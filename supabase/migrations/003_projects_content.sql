-- Add optional content (Markdown) to projects for detail page body
alter table public.projects
  add column if not exists content text not null default '';
