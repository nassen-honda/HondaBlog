-- Seed data: run after 001_initial_schema.sql (in Supabase SQL Editor)
-- Projects (from original src/data/projects.ts)
insert into public.projects (title, description, slug, tags, link) values
  ('Project Alpha', 'A futuristic dashboard with real-time analytics and glass-style UI.', 'project-alpha', array['Next.js', 'TypeScript', 'Tailwind'], '#'),
  ('API Gateway', 'High-performance API gateway with rate limiting and monitoring.', 'api-gateway', array['Node.js', 'Rust', 'API'], '#'),
  ('Dev Tools CLI', 'Command-line toolkit for developers. Fast, minimal, and extensible.', 'dev-tools-cli', array['CLI', 'TypeScript', 'Open Source'], '#')
on conflict (slug) do nothing;

-- Posts (from src/content/posts MDX)
insert into public.posts (title, description, slug, content, tags, date, status) values
  (
    'Hello World',
    'First post on the blog. A short intro to what this site is about.',
    'hello-world',
    E'Welcome to **HondaBlog**. This is a tech-style portfolio and blog built with Next.js 15, Tailwind, and MDX.\n\n## What you''ll find here\n\n- **Projects** — Side projects and experiments\n- **Blog** — Notes and articles on dev and design\n\nThanks for stopping by.',
    array['meta', 'intro'],
    '2025-02-10',
    'published'
  ),
  (
    'Next.js 15 Quick Tips',
    'A few practices for App Router, Server Components, and performance.',
    'nextjs-tips',
    E'Building with **Next.js 15** and the App Router? Here are a few tips that help keep things fast and maintainable.\n\n## Prefer Server Components\n\nKeep components as Server Components by default. Only add `"use client"` when you need interactivity, browser APIs, or hooks.\n\n## Explicit fetch caching\n\nIn Next.js 15, `fetch` is no longer cached by default. For static or reusable data, set `cache: ''force-cache''` or use `revalidate`.\n\n## Use next/image\n\nAlways use the `next/image` component for images so you get optimization and avoid layout shift. Provide `width` and `height` or use `fill` with a sized container.\n\nThat''s it for now. More posts coming soon.',
    array['Next.js', 'React', 'performance'],
    '2025-02-09',
    'published'
  )
on conflict (slug) do nothing;
