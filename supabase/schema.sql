-- KTVerse initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  bio text default '',
  birthday date,
  birthday_public boolean not null default false,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null default 'update',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  starts_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','moderator'))
);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.announcements enable row level security;
alter table public.events enable row level security;
alter table public.user_roles enable row level security;

-- Profiles: authenticated users can read public profile fields; members edit only themselves.
create policy "profiles readable by authenticated" on public.profiles for select to authenticated using (true);
create policy "members insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "members update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Fan wall: members submit pending posts; only approved posts are visible to authenticated members.
create policy "read approved posts" on public.posts for select to authenticated using (status = 'approved' or author_id = auth.uid());
create policy "submit own pending post" on public.posts for insert to authenticated with check (author_id = auth.uid() and status = 'pending');

-- Public read-only published content.
create policy "read published announcements" on public.announcements for select to anon, authenticated using (published = true);
create policy "read events" on public.events for select to anon, authenticated using (true);

-- Role table: users may see only their own role; assignment is performed by project owner in SQL editor.
create policy "read own role" on public.user_roles for select to authenticated using (user_id = auth.uid());

-- Do not add a public insert/update policy to user_roles. Assign the first admin manually:
-- insert into public.user_roles(user_id, role) values ('AUTH_USER_UUID', 'admin');
-- For admin writes, implement SECURITY DEFINER RPCs or server-side routes that verify user_roles.
