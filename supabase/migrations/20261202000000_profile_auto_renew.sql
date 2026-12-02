-- Whether the Stripe subscription will renew at the end of the current year.
-- false = the customer chose "pay for one year" (or turned renewal off in the portal).
alter table public.profiles
  add column if not exists auto_renew boolean;
