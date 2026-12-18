# Stripe Premium: Setup Checklist

How Premium works end to end, and what is still needed to switch it on. Status as of **2026-12-18**.

> **New Stripe account (2026-12-18).** The account used in November was replaced. Its price (`price_1UeYoE…`) and webhook (`we_1UeZvz…`) are no longer used. Customer IDs saved in `profiles.stripe_customer_id` from the old account are replaced automatically the next time that user starts checkout.

## Flow
1. User signs in at `/auth`. The `handle_new_user` trigger creates their `public.profiles` row.
2. On `/billing`, **Upgrade Now** calls `create-checkout-session`, which redirects to Stripe Checkout (yearly subscription). It refuses if the customer already has an active subscription, and closes any older checkout page the customer still has open, so nobody can pay twice.
3. Stripe sends events to `stripe-webhook`, which sets `profiles.is_premium` (true while the status is `active`, `trialing` or `past_due`). It looks at all of the customer's subscriptions, so cancelling a duplicate or an ended one never removes access from a paid one.
4. `/billing?status=success` polls `profiles` until Premium shows up, and asks Stripe directly through `sync-subscription` on the first and fifth try. The app also calls `sync-subscription` once per browser session for any Stripe customer who shows as not Premium (or whose paid period has ended), and `/billing` has an "Already paid? Refresh my access" link. So Premium does not depend on the webhook alone.
5. **Manage Subscription** calls `create-customer-portal`, which opens the Stripe billing portal (cancel at period end, update card, invoices).

## Current state
| Piece | Status |
|---|---|
| Stripe price `price_1Uo2Ew3z6Y7UJp6tFAcYFVNl` (new account) | ✅ saved as `STRIPE_PRICE_ID` (2026-12-18) |
| Edge Function secrets `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | ✅ updated 2026-12-18 for the new account |
| `ALLOWED_ORIGINS` | ✅ `http://localhost:3000`, `http://localhost:3001`, `https://www.arabicdictionary.online`, `https://arabicdictionary.online` (set 2026-11-29) |
| Stripe webhook endpoint (new account) | ⬜ check it exists, with the events below |
| Stripe customer portal (new account) | ⬜ Settings → Billing → Customer portal → activate (cancel at period end, no plan switching) |
| Edge Functions | ⬜ deploy all four (`create-checkout-session`, `create-customer-portal`, `stripe-webhook`, new `sync-subscription`) after the 2026-12-18 changes |
| DB migrations (`profiles`, RLS, trigger, grants) | ✅ applied to remote |
| Front end (`BillingPage`, `AuthPage`, `PremiumModal`, `PremiumContext`) | ✅ wired |
| Auth: email + password sign-up/sign-in, email-link login, forgot/reset password | ✅ in `/auth`; email confirmation is required (`mailer_autoconfirm: false`) |

## Auth settings to check (Supabase Dashboard → Authentication → URL Configuration)
- **Site URL**: your production domain.
- **Redirect URLs** must include `http://localhost:3000/**` and `https://YOUR-DOMAIN/**`. Otherwise confirmation, magic-link and password-reset emails redirect to the Site URL instead of `/auth`.
- The built-in Supabase email sender is heavily rate-limited (a few emails per hour). For real users, set up custom SMTP (e.g. Resend) under Authentication → Emails.

## Remaining steps

### 1. Webhook endpoint (Stripe)
- URL: `https://bdwpavckdqqmionygyvf.supabase.co/functions/v1/stripe-webhook`
- Events from: your account. Payload style: snapshot or thin (both are handled). API version: the default (latest); the code handles newer versions.
- Events:
  `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
  `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`,
  `customer.subscription.paused`, `customer.subscription.resumed`,
  `invoice.paid`, `invoice.payment_failed`
- Afterwards, copy its **signing secret** (`whsec_…`) from the Stripe Dashboard → Developers → Webhooks.

### 2. Secrets (Supabase)
`SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically to Edge Functions. Set the rest **yourself** in a terminal, so keys never pass through chat:
```powershell
supabase secrets set --project-ref bdwpavckdqqmionygyvf STRIPE_PRICE_ID=price_1Uo2Ew3z6Y7UJp6tFAcYFVNl ALLOWED_ORIGINS="http://localhost:3000,https://YOUR-DOMAIN"
```
```powershell
supabase secrets set --project-ref bdwpavckdqqmionygyvf STRIPE_SECRET_KEY=sk_... STRIPE_WEBHOOK_SECRET=whsec_...
```
`ALLOWED_ORIGINS` must list every origin the app is served from (exact match, no trailing slash). Otherwise checkout fails with "This app origin is not allowed."

### 3. Deploy functions (re-run after any function change)
```powershell
npx supabase functions deploy create-checkout-session create-customer-portal stripe-webhook sync-subscription --project-ref bdwpavckdqqmionygyvf
```
`config.toml` already sets `verify_jwt = false` for `stripe-webhook` (Stripe can't send a Supabase JWT, so the function checks the Stripe signature instead) and `true` for the others. Shared billing rules live in `supabase/functions/_shared/billing.ts`, which is bundled into each function at deploy, so redeploy every function that imports it after changing it.

### 4. Test
- **Prefer Stripe test mode first**: use a test `sk_test_…` key, a test-mode copy of the price, and a test webhook. Then pay with card `4242 4242 4242 4242`.
- **Testing on the live account without paying:** Stripe Dashboard → Product catalogue → Coupons → create a 100%-off coupon (duration: once) with a promotion code limited to 1 use. Checkout already accepts promotion codes. Afterwards, cancel that test subscription in the Dashboard.
- Check: after Checkout, `/billing` flips to "Premium Active". `profiles.is_premium` is true. Cancelling in the portal sets `subscription_status` (Premium stays until the period ends, then a `customer.subscription.deleted` event turns it off).
- Function logs: Supabase Dashboard → Edge Functions → logs.

## Cancellation waiver and legal pages (added 2026-12-18)
- `/terms`, `/privacy` and `/refunds` (`src/pages/LegalPages.jsx`) take the business details from `src/data/legal.js`. Fill in `ownerName` and `address` there: UK law asks a sole trader trading under a business name to show both.
- `/billing` has a required tick-box: Premium starts at once and the buyer gives up the 14-day cancellation right, so the fee is non-refundable. `create-checkout-session` refuses without it (`waiverAccepted: true`) and saves `cancellation_waiver`, `waiver_accepted_at` and `terms_version` (from `TERMS_VERSION` in `legal.js`) on the checkout session and subscription.
- **Deploy order:** put the website live first, then deploy `create-checkout-session`. The other way round, the old website doesn't send the tick-box answer and checkout is refused until the site updates.
- Stripe Dashboard → Settings → Business → Public details: add the Terms (`/terms`) and Refund (`/refunds`) links. Settings → Billing → Subscriptions and emails: turn on emails about upcoming renewals.
- If you refund a payment, also cancel that subscription in the Stripe Dashboard, as the Refund policy says Premium for a refunded payment ends.

## Access rules (added 2026-11-23)
- **Full access:** paying (`is_premium`, set by the webhook for `active`, `trialing` and `past_due`), `is_admin`, or `is_complimentary`.
- **Free:** everyone else, including signed-out visitors: 25 verbs, 25 nouns, all adjectives and adverbs (`src/data/freeWords.js`). Locked words show with 🔒 in lists. Opening one shows an upgrade card.
- **Grant admin or complimentary access:** Supabase Dashboard → Table Editor → `profiles` → set `is_admin` or `is_complimentary` to `true` for that user's row. They need to reload the app. Checkout refuses these accounts ("already has full access").
- **Known limitation:** gating is client-side, and all word data ships in the JS bundle. Real protection would need Premium words served from Supabase behind RLS.
