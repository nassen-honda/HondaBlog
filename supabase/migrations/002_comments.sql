-- Comments: polymorphic (post or project), require auth to write
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('post', 'project')),
  entity_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

create index if not exists idx_comments_entity on public.comments (entity_type, entity_id);

alter table public.comments enable row level security;

-- Allow anyone to read profile email for users who have commented (for comment author display)
drop policy if exists "Anyone can read comment author profile" on public.profiles;
create policy "Anyone can read comment author profile"
  on public.profiles for select
  using (
    exists (select 1 from public.comments c where c.user_id = profiles.id)
  );

drop policy if exists "Anyone can read comments" on public.comments;
create policy "Anyone can read comments"
  on public.comments for select
  using (true);

-- Authenticated users can insert their own comment
drop policy if exists "Authenticated can insert own comment" on public.comments;
create policy "Authenticated can insert own comment"
  on public.comments for insert
  with check (auth.uid() = user_id);

-- Only author or admin can update
drop policy if exists "Author or admin can update comment" on public.comments;
create policy "Author or admin can update comment"
  on public.comments for update
  using (
    auth.uid() = user_id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Only author or admin can delete
drop policy if exists "Author or admin can delete comment" on public.comments;
create policy "Author or admin can delete comment"
  on public.comments for delete
  using (
    auth.uid() = user_id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );
