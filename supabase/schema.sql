-- À coller dans Supabase > SQL Editor > New query, puis Run.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Chaque utilisateur ne voit et ne modifie que sa propre ligne.
create policy "lire sa progression" on public.progress
  for select using (auth.uid() = user_id);
create policy "créer sa progression" on public.progress
  for insert with check (auth.uid() = user_id);
create policy "modifier sa progression" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
