import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Slugify: lowercase, replace spaces with hyphens, remove non-alphanumeric except hyphen.
 */
function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "item";
}

/**
 * Find a slug that does not exist for the given locale in the table.
 * Tries baseSlug, then baseSlug-1, baseSlug-2, ...
 */
async function findUniqueSlug(
  supabase: SupabaseClient,
  table: "posts" | "projects",
  baseSlug: string,
  locale: string
): Promise<string> {
  const base = baseSlug || "item";
  let slug = base;
  let n = 0;
  for (;;) {
    const { data } = await supabase
      .from(table)
      .select("slug")
      .eq("slug", slug)
      .eq("locale", locale)
      .limit(1);
    if (!data || data.length === 0) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

/**
 * Generate a unique slug for new post/project: slugify(title), then base-1, base-2 if collision.
 */
export async function generateUniqueSlug(
  supabase: SupabaseClient | null,
  table: "posts" | "projects",
  title: string,
  locale: string
): Promise<string> {
  if (!supabase) return slugify(title || "item");
  const base = slugify(title || "item");
  return findUniqueSlug(supabase, table, base, locale);
}
