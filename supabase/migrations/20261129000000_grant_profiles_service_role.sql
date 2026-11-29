-- Edge Functions (create-checkout-session, create-customer-portal, stripe-webhook)
-- read and write profiles with the service_role key. This project does not grant
-- table privileges by default, so without this they fail with
-- "permission denied for table profiles". Browser users keep select-only access
-- to their own row (see 20261122113000_grant_profile_read.sql and the RLS policy).
grant select, insert, update on table public.profiles to service_role;
