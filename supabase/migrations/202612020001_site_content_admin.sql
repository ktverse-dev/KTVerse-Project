-- KTVerse site-wide content manager. Safe additive migration.
create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  page_key text not null check (char_length(page_key) between 1 and 40),
  block_key text not null check (char_length(block_key) between 1 and 80),
  title text not null default '',
  eyebrow text not null default '',
  body text not null default '',
  image_url text,
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  unique(page_key, block_key)
);
create index if not exists site_content_public_order_idx
  on public.site_content(page_key, published, sort_order);
alter table public.site_content enable row level security;
drop policy if exists "public can read published site content" on public.site_content;
create policy "public can read published site content"
  on public.site_content for select to anon, authenticated using (published = true);
-- No browser write policies: all edits go through server routes that verify user_roles.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 10485760, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif'];
drop policy if exists "public can view KTVerse media" on storage.objects;
create policy "public can view KTVerse media" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-media');
