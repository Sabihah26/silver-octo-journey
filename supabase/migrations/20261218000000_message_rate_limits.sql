-- Rate limit for the send-report-email Edge Function (Contact and Report an
-- Error forms). One row per accepted message: a salted SHA-256 of the sender's
-- IP, never the IP itself. Only the function (service_role) reads or writes it;
-- RLS is on with no policies, so browser users have no access at all.
create table if not exists public.message_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists message_rate_limits_ip_created_idx
  on public.message_rate_limits (ip_hash, created_at);
create index if not exists message_rate_limits_created_idx
  on public.message_rate_limits (created_at);

alter table public.message_rate_limits enable row level security;

-- This project does not grant table privileges by default
-- (see 20261129000000_grant_profiles_service_role.sql).
grant select, insert, delete on table public.message_rate_limits to service_role;

-- send-report-email also stores a copy of each message in public.reports.
-- That table was created in the dashboard and has no migration of its own, so
-- only grant if it exists; the function writes nothing but its "description".
do $$
begin
  if to_regclass('public.reports') is not null then
    grant insert on table public.reports to service_role;
  end if;
end;
$$;
