-- Hoppily veritabanı şeması
-- Supabase > SQL Editor > New query: bu dosyanın tamamını yapıştırıp "Run" deyin.

create table if not exists public.kids (
  id          text primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists kids_user_id_idx on public.kids(user_id);

-- Satır düzeyi güvenlik: her ebeveyn yalnızca kendi çocuklarını görür ve değiştirir.
alter table public.kids enable row level security;

drop policy if exists "kids_select_own" on public.kids;
drop policy if exists "kids_insert_own" on public.kids;
drop policy if exists "kids_update_own" on public.kids;
drop policy if exists "kids_delete_own" on public.kids;

create policy "kids_select_own" on public.kids for select to authenticated using (auth.uid() = user_id);
create policy "kids_insert_own" on public.kids for insert to authenticated with check (auth.uid() = user_id);
create policy "kids_update_own" on public.kids for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "kids_delete_own" on public.kids for delete to authenticated using (auth.uid() = user_id);

-- Yeni Supabase projelerinde tablolar Data API'ye kendiliğinden açılmaz.
-- Giriş yapmış kullanıcıların (yine yalnızca kendi satırlarına, RLS sayesinde) erişebilmesi için:
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.kids to authenticated;
