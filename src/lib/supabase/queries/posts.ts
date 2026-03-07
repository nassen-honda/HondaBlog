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

export async function getPosts(supabase: SupabaseClient | null): Promise<PostMeta[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("posts")
    .select("title, description, date, tags, slug")
    .eq("status", "published")
    .order("date", { ascending: false });
  if (error) return [];
  return (data ?? []).map((row) => rowToMeta(row));
}

export async function getPostsForAdmin(
  supabase: SupabaseClient | null,
  opts?: { search?: string; status?: string }
): Promise<(PostMeta & { status: string; id: string })[]> {
  if (!supabase) return [];
  let q = supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, status")
    .order("date", { ascending: false });
  if (opts?.search?.trim()) {
    const term = opts.search.trim().replace(/'/g, "''");
    q = q.or(`title.ilike.%${term}%,slug.ilike.%${term}%`);
  }
  if (opts?.status && opts.status !== "all") {
    q = q.eq("status", opts.status);
  }
  const { data, error } = await q;
  if (error) return [];
  return (data ?? []).map((row) => ({
    ...rowToMeta(row),
    status: row.status ?? "draft",
    id: row.id,
  }));
}

export async function getPostBySlug(
  supabase: SupabaseClient | null,
  slug: string
): Promise<(Post & { id: string }) | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, content")
    .eq("slug", slug)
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
}

export async function getPostById(
  supabase: SupabaseClient | null,
  id: string
): Promise<PostRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, description, date, tags, slug, content, status")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return {
    id: data.id,
    ...rowToMeta(data),
    content: data.content ?? "",
    status: data.status ?? "draft",
  };
}
