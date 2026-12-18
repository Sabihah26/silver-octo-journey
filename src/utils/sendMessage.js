// Sends the Contact and Report an Error forms to the owner through the
// send-report-email Edge Function. Resolves only when the email was accepted;
// throws an Error with a message fit to show the user otherwise.
import { isSupabaseConfigured, supabase } from "../supabase";

export const OWNER_EMAIL = "aarabic.dictionary@gmail.com";

// Keep in step with supabase/functions/send-report-email/index.ts.
export const MESSAGE_LIMITS = {
  name: 100,
  email: 254,
  message: 5000,
  itemNumber: 50,
};

const FALLBACK = `Your message could not be sent. Please email us directly at ${OWNER_EMAIL}.`;

export async function sendMessage(payload) {
  if (!isSupabaseConfigured) throw new Error(FALLBACK);

  let result;
  try {
    result = await supabase.functions.invoke("send-report-email", { body: payload });
  } catch {
    throw new Error(FALLBACK);
  }

  const { data, error } = result;
  if (error) {
    // supabase-js hides the function's JSON body behind a generic error.
    let message;
    try {
      message = (await error.context?.json?.())?.error;
    } catch {
      // not JSON (network failure, CORS, function not deployed)
    }
    throw new Error(message ? `${message}` : FALLBACK);
  }
  if (data?.ok !== true) throw new Error(FALLBACK);
}
