-- KTVerse username/password authentication support.
-- Additive migration: existing tables and records are not dropped.
alter table public.profiles
  add column if not exists username text;

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username))
  where username is not null;

alter table public.profiles
  add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9._]{3,30}$');

create table if not exists public.recovery_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code_hash text not null unique,
  created_at timestamptz not null default now(),
  used_at timestamptz
);
alter table public.recovery_codes enable row level security;
-- No client policies: service-role-only access.

create table if not exists public.auth_rate_limits (
  bucket_key text primary key,
  window_started_at timestamptz not null,
  attempts integer not null default 0
);
alter table public.auth_rate_limits enable row level security;
-- No client policies: service-role-only access.

create or replace function public.ktverse_check_auth_rate_limit(
  p_bucket_key text, p_limit integer, p_window_seconds integer
) returns boolean
language plpgsql security definer set search_path = public
as $$
declare allowed boolean;
begin
  insert into public.auth_rate_limits(bucket_key, window_started_at, attempts)
  values (p_bucket_key, now(), 1)
  on conflict (bucket_key) do update
    set attempts = case
      when auth_rate_limits.window_started_at < now() - make_interval(secs => p_window_seconds) then 1
      else auth_rate_limits.attempts + 1
    end,
    window_started_at = case
      when auth_rate_limits.window_started_at < now() - make_interval(secs => p_window_seconds) then now()
      else auth_rate_limits.window_started_at
    end;
  select attempts <= p_limit into allowed
  from public.auth_rate_limits where bucket_key = p_bucket_key;
  return coalesce(allowed, false);
end;
$$;

create or replace function public.ktverse_consume_recovery_code(
  p_username text, p_code_hash text
) returns uuid
language plpgsql security definer set search_path = public
as $$
declare found_user uuid;
begin
  update public.recovery_codes rc
    set used_at = now()
  where rc.id = (
    select r.id
    from public.recovery_codes r
    join public.profiles p on p.id = r.user_id
    where lower(p.username) = lower(p_username)
      and r.code_hash = p_code_hash
      and r.used_at is null
    for update of r
    limit 1
  )
  returning rc.user_id into found_user;
  return found_user;
end;
$$;

revoke all on function public.ktverse_check_auth_rate_limit(text, integer, integer) from public, anon, authenticated;
revoke all on function public.ktverse_consume_recovery_code(text, text) from public, anon, authenticated;
grant execute on function public.ktverse_check_auth_rate_limit(text, integer, integer) to service_role;
grant execute on function public.ktverse_consume_recovery_code(text, text) to service_role;
