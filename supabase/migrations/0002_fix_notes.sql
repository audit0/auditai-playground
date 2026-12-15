-- Turn on row level security for public.notes
-- Proposed by Audit AI. Read it, then apply it with the rest of your migrations.
alter table public.notes enable row level security;

create policy "notes: owner reads" on public.notes
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "notes: owner writes" on public.notes
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
