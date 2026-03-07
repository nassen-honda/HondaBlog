import type { SupabaseClient } from "@supabase/supabase-js";

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  tags: string[];
  slug: string;
}

export interface Post extends PostMeta {
  content: string;
}

function rowToMeta(row: {
  title: string;
  description: string | null;
  date: string;
  tags: string[] | null;
  slug: string;
}): PostMeta {
  return {
    title: row.title,
    description: row.description ?? "",
    date: row.date,
    tags: row.tags ?? [],
    slug: row.slug,
  };
}

export async function getPosts(
  supabase: SupabaseClient | null,
  locale: string
): Promise<PostMeta[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("posts")
    .select("title, description, date, tags, slug")
    .eq("status", "published")
    .eq("locale", locale)
    .order("date", { ascending: false });
  if (error) return [];
  return (data ?? []).map((row) => rowToMeta(row));
}

/** Public list with pagination for infinite scroll. */
export async function getPostsPage(
  supabase: SupabaseClient | null,
  locale: string,
  page: number,
  pageSize: number
): Promise<{ items: PostMeta[]; hasMore: boolean }> {
  if (!supabase) return { items: [], hasMore: false };
  const p = Math.max(1, page);
  const size = Math.min(50, Math.max(1, pageSize));
  const from = (p - 1) * size;
  const to = from + size - 1;
  const { data, error, count } = await supabase
    .from("posts")
    .select("title, description, date, tags, slug", { count: "exact" })
    .eq("status", "published")
    .eq("locale", locale)
    .order("date", { ascending: false })
    .range(from, to);
  if (error) return { items: [], hasMore: false };
  const total = count ?? 0;
  const items = (data ?? []).map((row) => rowToMeta(row));
  const hasMore = from + items.length < total;
  return { items, hasMore };
}

export async function getPostsForAdmin(
  supabase: SupabaseClient | null,
  opts?: { search?: string; status?: string; locale?: string; page?: number; pageSize?: number }
): Promise<{ items: (PostMeta & { status: string; id: string; locale: string })[]; total: number }> {
  if (!supabase) return { items: [], total: 0 };
  const page = Math.max(1, opts?.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, opts?.pageSize ?? 10));
  let q = supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, status, locale", { count: "exact" })
    .order("date", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);
  if (opts?.search?.trim()) {
    const term = opts.search.trim().replace(/'/g, "''");
    q = q.or(`title.ilike.%${term}%,slug.ilike.%${term}%`);
  }
  if (opts?.status && opts.status !== "all") {
    q = q.eq("status", opts.status);
  }
  if (opts?.locale && opts.locale !== "all") {
    q = q.eq("locale", opts.locale);
  }
  const { data, error, count } = await q;
  if (error) return { items: [], total: 0 };
  const total = count ?? 0;
  const items = (data ?? []).map((row) => ({
    ...rowToMeta(row),
    status: row.status ?? "draft",
    id: row.id,
    locale: row.locale ?? "zh",
  }));
  return { items, total };
}

export async function getPostBySlug(
  supabase: SupabaseClient | null,
  slug: string,
  locale: string
): Promise<(Post & { id: string }) | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, content")
    .eq("slug", slug)
    .eq("locale", locale)
    .eq("status", "published")
    .single();
  if (error || !data) return null;
  return {
    id: data.id,
    ...rowToMeta(data),
    content: data.content ?? "",
  };
}

export interface PostRow extends Post {
  id: string;
  status: string;
  locale: string;
}

export async function getPostById(
  supabase: SupabaseClient | null,
  id: string
): Promise<PostRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, content, status, locale")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return {
    id: data.id,
    ...rowToMeta(data),
    content: data.content ?? "",
    status: data.status ?? "draft",
    locale: data.locale ?? "zh",
  };
}
