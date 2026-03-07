import type { SupabaseClient } from "@supabase/supabase-js";
import type { Project } from "@/data/projects";

export async function getProjects(supabase: SupabaseClient | null, locale: string): Promise<Project[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("projects")
    .select("title, description, slug, tags, image, link")
    .eq("locale", locale)
    .order("created_at", { ascending: false });
  if (error) return [];
  return (data ?? []).map((row) => ({
    title: row.title,
    description: row.description ?? "",
    slug: row.slug,
    tags: row.tags ?? [],
    image: row.image ?? undefined,
    link: row.link ?? undefined,
  }));
}

/** Public list with pagination for infinite scroll. */
export async function getProjectsPage(
  supabase: SupabaseClient | null,
  locale: string,
  page: number,
  pageSize: number
): Promise<{ items: Project[]; hasMore: boolean }> {
  if (!supabase) return { items: [], hasMore: false };
  const p = Math.max(1, page);
  const size = Math.min(50, Math.max(1, pageSize));
  const from = (p - 1) * size;
  const to = from + size - 1;
  const { data, error, count } = await supabase
    .from("projects")
    .select("title, description, slug, tags, image, link", { count: "exact" })
    .eq("locale", locale)
    .order("created_at", { ascending: false })
    .range(from, to);
  if (error) return { items: [], hasMore: false };
  const total = count ?? 0;
  const items = (data ?? []).map((row) => ({
    title: row.title,
    description: row.description ?? "",
    slug: row.slug,
    tags: row.tags ?? [],
    image: row.image ?? undefined,
    link: row.link ?? undefined,
  }));
  const hasMore = from + items.length < total;
  return { items, hasMore };
}

export async function getProjectBySlug(
  supabase: SupabaseClient | null,
  slug: string,
  locale: string
): Promise<(Project & { id: string }) | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content")
    .eq("slug", slug)
    .eq("locale", locale)
    .single();
  if (error || !data) return null;
  return {
    id: data.id,
    title: data.title,
    description: data.description ?? "",
    slug: data.slug,
    tags: data.tags ?? [],
    image: data.image ?? undefined,
    link: data.link ?? undefined,
    content: data.content ?? undefined,
  };
}

export interface ProjectRow extends Project {
  id: string;
  locale: string;
}

export async function getProjectsForAdmin(
  supabase: SupabaseClient | null,
  opts?: { search?: string; locale?: string; page?: number; pageSize?: number }
): Promise<{ items: ProjectRow[]; total: number }> {
  if (!supabase) return { items: [], total: 0 };
  const page = Math.max(1, opts?.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, opts?.pageSize ?? 10));
  let q = supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content, locale", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);
  if (opts?.search?.trim()) {
    const term = opts.search.trim().replace(/'/g, "''");
    q = q.or(`title.ilike.%${term}%,slug.ilike.%${term}%`);
  }
  if (opts?.locale && opts.locale !== "all") {
    q = q.eq("locale", opts.locale);
  }
  const { data, error, count } = await q;
  if (error) return { items: [], total: 0 };
  const total = count ?? 0;
  const items = (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    slug: row.slug,
    tags: row.tags ?? [],
    image: row.image ?? undefined,
    link: row.link ?? undefined,
    content: row.content ?? undefined,
    locale: row.locale ?? "zh",
  }));
  return { items, total };
}

export async function getProjectById(
  supabase: SupabaseClient | null,
  id: string
): Promise<ProjectRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content, locale")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return {
    id: data.id,
    title: data.title,
    description: data.description ?? "",
    slug: data.slug,
    tags: data.tags ?? [],
    image: data.image ?? undefined,
    link: data.link ?? undefined,
    content: data.content ?? undefined,
    locale: data.locale ?? "zh",
  };
}
