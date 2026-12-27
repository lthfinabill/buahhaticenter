-- =====================================================================
--  SETUP SUPABASE · Buah Hati Center (Klinik Fisioterapi Anak)
--  LANGKAH 1 dari 2. Cara pakai: Supabase > SQL Editor > New query > tempel SELURUH isi file ini > Run.
--  Setelah berhasil, lanjutkan dengan file data-contoh.sql (LANGKAH 2).
--  PENTING: ganti 'GANTI-DENGAN-EMAIL-ADMIN@contoh.com' (baris "admins") dengan email
--  yang akan Anda pakai untuk login admin, SEBELUM menekan Run.
--  Aman dijalankan ulang: tabel yang sudah ada tidak dihapus dan data contoh tidak digandakan.
-- =====================================================================

-- 1) DAFTAR ADMIN ------------------------------------------------------
create table if not exists admins (email text primary key);
insert into admins (email) values ('luthfinabilramadhan@gmail.com'), ('adminbuahhati@gmail.com') on conflict do nothing;
alter table admins enable row level security;   -- tanpa policy = tidak bisa dibaca lewat API publik

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- 2) TABEL --------------------------------------------------------------
create table if not exists content   (key text primary key, value text not null default '', tr jsonb not null default '{}');
create table if not exists settings  (key text primary key, value text not null default '', tr jsonb not null default '{}');
create table if not exists items (
  id bigint generated always as identity primary key, kind text not null,
  title text not null default '', body text not null default '', extra text not null default '',
  num int not null default 5, sort_order int not null default 0, tr jsonb not null default '{}');
create table if not exists therapists (
  id bigint generated always as identity primary key, name text not null, title text default '', specialty text default '',
  photo text default '', bio text default '', education text default '', experience text default '', certifications text default '',
  published boolean not null default true, sort_order int not null default 0, tr jsonb not null default '{}');
create table if not exists services (
  id bigint generated always as identity primary key, slug text unique, name text not null, short text default '', goal text default '',
  suitable text default '', age_range text default '', duration text default '', image text default '', color text not null default 'mint',
  featured boolean not null default false, published boolean not null default true, sort_order int not null default 0, tr jsonb not null default '{}');
create table if not exists categories (
  id bigint generated always as identity primary key, name text not null, slug text unique, tr jsonb not null default '{}');
create table if not exists articles (
  id bigint generated always as identity primary key, slug text unique not null, title text not null, summary text default '', body text default '',
  image text default '', category_id bigint references categories(id) on delete set null,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at date not null default current_date, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  tr jsonb not null default '{}');
create table if not exists media (
  id bigint generated always as identity primary key, path text unique not null, original text default '', alt text default '',
  size int default 0, width int, height int, created_at timestamptz not null default now());
create table if not exists bookings (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 100),
  phone text not null check (char_length(phone) between 6 and 30),
  child_name text not null check (char_length(child_name) between 1 and 100),
  child_age text not null check (char_length(child_age) between 1 and 40),
  service text default '' check (char_length(service) <= 120),
  preferred_date text default '' check (char_length(preferred_date) <= 30),
  message text default '' check (char_length(message) <= 1500),
  status text not null default 'baru' check (status in ('baru','dihubungi','selesai')),
  created_at timestamptz not null default now());

-- 3) KEAMANAN (Row Level Security) -------------------------------------
-- Pengunjung: hanya boleh MEMBACA konten yang tampil + MENGIRIM booking.
-- Admin (email terdaftar di tabel admins): boleh membaca/menulis/menghapus semuanya.
do $$ declare t text; begin
  foreach t in array array['content','settings','items','therapists','services','categories','articles','media','bookings'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "admin_all" on %I', t);
    execute format('create policy "admin_all" on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

drop policy if exists "public_read" on content;    create policy "public_read" on content    for select to anon, authenticated using (true);
drop policy if exists "public_read" on settings;   create policy "public_read" on settings   for select to anon, authenticated using (true);
drop policy if exists "public_read" on items;      create policy "public_read" on items      for select to anon, authenticated using (true);
drop policy if exists "public_read" on categories; create policy "public_read" on categories for select to anon, authenticated using (true);
drop policy if exists "public_read" on therapists; create policy "public_read" on therapists for select to anon, authenticated using (published);
drop policy if exists "public_read" on services;   create policy "public_read" on services   for select to anon, authenticated using (published);
drop policy if exists "public_read" on articles;   create policy "public_read" on articles   for select to anon, authenticated using (status = 'published' and published_at <= current_date);
drop policy if exists "public_book" on bookings;   create policy "public_book" on bookings   for insert to anon, authenticated with check (status = 'baru');

-- Hak akses dasar ke API (tetap dibatasi aturan RLS di atas)
grant usage on schema public to anon, authenticated;
grant select on content, settings, items, therapists, services, categories, articles to anon;
grant insert on bookings to anon;
grant select, insert, update, delete on content, settings, items, therapists, services, categories, articles, media, bookings to authenticated;
grant execute on function is_admin() to anon, authenticated;

-- 4) PENYIMPANAN GAMBAR (Storage) ---------------------------------------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "media_admin_insert" on storage.objects; create policy "media_admin_insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and is_admin());
drop policy if exists "media_admin_update" on storage.objects; create policy "media_admin_update" on storage.objects for update to authenticated using (bucket_id = 'media' and is_admin());
drop policy if exists "media_admin_delete" on storage.objects; create policy "media_admin_delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and is_admin());

-- Selesai langkah 1. Lanjut: jalankan file data-contoh.sql.

-- Penulis & SEO artikel
alter table articles add column if not exists author text not null default '';
alter table articles add column if not exists seo_title text not null default '';
alter table articles add column if not exists seo_description text not null default '';
alter table articles add column if not exists noindex boolean not null default false;
