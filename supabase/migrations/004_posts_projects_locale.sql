-- Add publish language (locale) to posts and projects.
-- Same slug can exist per locale (e.g. hello-world in zh and en).

-- Posts
alter table public.posts
  add column if not exists locale text not null default 'zh' check (locale in ('zh', 'en'));

alter table public.posts drop constraint if exists posts_slug_key;
alter table public.posts add constraint posts_slug_locale_key unique (slug, locale);

-- Projects
alter table public.projects
  add column if not exists locale text not null default 'zh' check (locale in ('zh', 'en'));

alter table public.projects drop constraint if exists projects_slug_key;
alter table public.projects add constraint projects_slug_locale_key unique (slug, locale);
