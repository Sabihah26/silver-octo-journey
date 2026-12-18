// send-report-email: delivers the Contact form (/contact) and the Report an
// Error form (/report-error) to the owner by email (Resend).
//
// Browser visitors are anonymous, so there is no user JWT to check
// (verify_jwt = false in config.toml). Instead the function:
//   - only answers origins listed in ALLOWED_ORIGINS (same secret as billing),
//   - validates every field and caps its length,
//   - rate-limits per IP and globally (table public.message_rate_limits),
//   - drops submissions that fill the hidden "website" honeypot field.
// It answers 200 { ok: true } only once Resend has accepted the email, so the
// form never shows "submitted" for a message the owner will not get.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const OWNER_EMAIL = Deno.env.get("REPORT_TO_EMAIL") || "aarabicdictionary@gmail.com";
const FROM_EMAIL = Deno.env.get("REPORT_FROM_EMAIL") || "Arabic Dictionary <onboarding@resend.dev>";

// Keep in step with src/utils/sendMessage.js.
const LIMITS = {
  name: 100,
  email: 254,
  message: 5000,
  itemNumber: 50,
};
const ITEM_TYPES = ["verb", "noun", "adjective", "adverb", "other"];
const ERROR_LOCATIONS = [
  "meaning", "conjugation", "root", "pattern",
  "transliteration", "example", "ui", "other",
];

const PER_IP_MAX = 5;            // messages per IP ...
const PER_IP_WINDOW_MIN = 10;    // ... per 10 minutes
const GLOBAL_MAX = 60;           // messages from everyone ...
const GLOBAL_WINDOW_MIN = 60;    // ... per hour

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function allowedOrigin(origin: string | null) {
  const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  return origin && allowedOrigins.includes(origin) ? origin : null;
}

// Trim, strip control characters (except newlines/tabs in long text) and enforce limits.
function text(value: unknown, field: string, max: number, { required = true, multiline = false } = {}) {
  if (value !== undefined && value !== null && typeof value !== "string") {
    throw new HttpError(400, "Invalid request.");
  }
  const cleaned = (value || "")
    .replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "")
    .trim();
  if (required && !cleaned) throw new HttpError(400, `Please fill in ${field}.`);
  if (cleaned.length > max) {
    throw new HttpError(400, `${field[0].toUpperCase()}${field.slice(1)} is too long (max ${max} characters).`);
  }
  return cleaned;
}

function emailField(value: unknown, required: boolean) {
  const email = text(value, "your email", LIMITS.email, { required });
  if (email && !EMAIL_RE.test(email)) throw new HttpError(400, "Please enter a valid email address.");
  return email;
}

function oneOf(value: unknown, field: string, allowed: string[]) {
  if (typeof value !== "string" || !allowed.includes(value)) {
    throw new HttpError(400, `Please choose ${field}.`);
  }
  return value;
}

type Built = { subject: string; body: string; replyTo: string };

function buildMessage(input: Record<string, unknown>): Built {
  if (input.kind === "contact") {
    const name = text(input.name, "your name", LIMITS.name);
    const email = emailField(input.email, true);
    const message = text(input.message, "your message", LIMITS.message, { multiline: true });
    return {
      subject: `Contact form: ${name}`,
      body: `New message from the Contact page\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
      replyTo: email,
    };
  }
  if (input.kind === "error_report") {
    const itemType = oneOf(input.itemType, "where the error is", ITEM_TYPES);
    const itemNumber = text(input.itemNumber, "the item number", LIMITS.itemNumber);
    const errorLocation = oneOf(input.errorLocation, "where exactly the error is", ERROR_LOCATIONS);
    const description = text(input.description, "the description", LIMITS.message, { multiline: true });
    const email = emailField(input.email, false);
    return {
      subject: `Error report: ${itemType} ${itemNumber} (${errorLocation})`,
      body:
        `New error report from the Report an Error page\n\n` +
        `Type: ${itemType}\nItem number: ${itemNumber}\nLocation: ${errorLocation}\n` +
        `Reporter email: ${email || "(not given)"}\n\n${description}`,
      replyTo: email,
    };
  }
  throw new HttpError(400, "Unknown form.");
}

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  return (forwarded?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// deno-lint-ignore no-explicit-any
async function enforceRateLimit(admin: any, ipHash: string) {
  const since = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

  const [perIp, global] = await Promise.all([
    admin.from("message_rate_limits").select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash).gte("created_at", since(PER_IP_WINDOW_MIN)),
    admin.from("message_rate_limits").select("id", { count: "exact", head: true })
      .gte("created_at", since(GLOBAL_WINDOW_MIN)),
  ]);
  if (perIp.error) throw perIp.error;
  if (global.error) throw global.error;

  if ((perIp.count ?? 0) >= PER_IP_MAX || (global.count ?? 0) >= GLOBAL_MAX) {
    throw new HttpError(429, "Too many messages sent. Please wait a few minutes, or email us directly.");
  }

  const { error } = await admin.from("message_rate_limits").insert({ ip_hash: ipHash });
  if (error) throw error;

  // Housekeeping: rows older than a day are never needed again.
  await admin.from("message_rate_limits").delete().lt("created_at", since(24 * 60));
}

async function sendEmail(msg: Built) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [OWNER_EMAIL],
      subject: msg.subject.slice(0, 200),
      text: msg.body,
      ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Resend rejected the email (${res.status}): ${await res.text()}`);
  }
}

serve(async (req) => {
  const origin = allowedOrigin(req.headers.get("origin"));
  const headers = {
    "Access-Control-Allow-Origin": origin || "null",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json",
  };
  const reply = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") {
    return new Response("ok", { status: origin ? 200 : 403, headers });
  }

  try {
    if (!origin) throw new HttpError(403, "This site is not allowed to send messages.");
    if (req.method !== "POST") throw new HttpError(405, "Method not allowed.");

    const raw = await req.text();
    if (raw.length > 20_000) throw new HttpError(413, "Message is too long.");
    let input: Record<string, unknown>;
    try {
      input = JSON.parse(raw);
    } catch {
      throw new HttpError(400, "Invalid request.");
    }
    if (!input || typeof input !== "object") throw new HttpError(400, "Invalid request.");

    // Honeypot: a hidden field people never see. Pretend success so bots move on.
    if (typeof input.website === "string" && input.website.trim()) {
      return reply(200, { ok: true });
    }

    const msg = buildMessage(input);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const admin = supabaseUrl && serviceRoleKey ? createClient(supabaseUrl, serviceRoleKey) : null;

    if (admin) {
      try {
        await enforceRateLimit(admin, await sha256(`${clientIp(req)}|${supabaseUrl}`));
      } catch (err) {
        if (err instanceof HttpError) throw err;
        // Missing table or DB hiccup: still deliver the message, but say so loudly.
        console.error("Rate limit check failed; sending anyway:", err);
      }
    } else {
      console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing; rate limit skipped.");
    }

    // Keep a copy in public.reports (best effort; email is the delivery that counts).
    if (admin) {
      const { error } = await admin
        .from("reports")
        .insert({ description: `${msg.subject}\n\n${msg.body}`.slice(0, 10_000) });
      if (error) console.error("Could not store a copy in reports:", error.message);
    }

    await sendEmail(msg);
    return reply(200, { ok: true });
  } catch (err) {
    if (err instanceof HttpError) return reply(err.status, { error: err.message });
    console.error("send-report-email failed:", err);
    return reply(500, { error: "Your message could not be sent. Please email us directly." });
  }
});
