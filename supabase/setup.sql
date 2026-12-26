-- Competition Math: storage for synced progress.
-- Paste this whole file into Supabase: SQL Editor -> New query -> Run.
-- Safe to run more than once.

create table if not exists public.user_data (
  user_id      uuid primary key references auth.users (id) on delete cascade,
  progress     jsonb not null default '{}'::jsonb,
  mock_results jsonb not null default '{}'::jsonb,
  updated_at   timestamptz not null default now()
);

-- Every student can read and change only their own row.
alter table public.user_data enable row level security;

drop policy if exists "own row: read"   on public.user_data;
drop policy if exists "own row: insert" on public.user_data;
drop policy if exists "own row: update" on public.user_data;
drop policy if exists "own row: delete" on public.user_data;
create policy "own row: read"   on public.user_data for select to authenticated using ((select auth.uid()) = user_id);
create policy "own row: insert" on public.user_data for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own row: update" on public.user_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own row: delete" on public.user_data for delete to authenticated using ((select auth.uid()) = user_id);

-- Signed-in users may use the table (still limited to their own row by the policies above).
-- Signed-out visitors get no access at all.
revoke all on public.user_data from anon;
grant select, insert, update, delete on public.user_data to authenticated;

-- Keep rows from growing without limit (about 1 MB each is far more than the site needs).
alter table public.user_data drop constraint if exists user_data_size;
alter table public.user_data add constraint user_data_size
  check (pg_column_size(progress) + pg_column_size(mock_results) < 1000000);
