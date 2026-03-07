import type { SupabaseClient } from "@supabase/supabase-js";
import type { Project } from "@/data/projects";

export async function getProjects(supabase: SupabaseClient | null): Promise<Project[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("projects")
    .select("title, description, slug, tags, image, link")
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

export async function getProjectBySlug(
  supabase: SupabaseClient | null,
  slug: string
): Promise<(Project & { id: string }) | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content")
    .eq("slug", slug)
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
}

export async function getProjectsForAdmin(
  supabase: SupabaseClient | null,
  opts?: { search?: string }
): Promise<ProjectRow[]> {
  if (!supabase) return [];
  let q = supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content")
    .order("created_at", { ascending: false });
  if (opts?.search?.trim()) {
    const term = opts.search.trim().replace(/'/g, "''");
    q = q.or(`title.ilike.%${term}%,slug.ilike.%${term}%`);
  }
  const { data, error } = await q;
  if (error) return [];
  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    slug: row.slug,
    tags: row.tags ?? [],
    image: row.image ?? undefined,
    link: row.link ?? undefined,
    content: row.content ?? undefined,
  }));
}

export async function getProjectById(
  supabase: SupabaseClient | null,
  id: string
): Promise<ProjectRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("projects")
    .select("id, title, description, slug, tags, image, link, content")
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
  };
}
