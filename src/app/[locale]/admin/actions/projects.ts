"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/auth";
import { getProjectById } from "@/lib/supabase/queries/projects";
import { generateUniqueSlug } from "@/lib/slug";
import type { ProjectRow } from "@/lib/supabase/queries/projects";

export async function createProject(
  locale: string,
  formData: FormData
): Promise<{ success?: boolean; error?: string }> {
  if (!(await requireAdmin())) return { error: "Unauthorized" };
  try {
    const supabase = await createClient();
    if (!supabase) return { error: "Service unavailable" };
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const content = (formData.get("content") as string) || "";
    const tagsStr = formData.get("tags") as string;
    const tags = tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const image = (formData.get("image") as string) || null;
    const link = (formData.get("link") as string) || null;
    const publishLocale = ((formData.get("locale") as string) || "zh") as "zh" | "en";

    const slug = await generateUniqueSlug(supabase, "projects", title, publishLocale);

    const { error } = await supabase.from("projects").insert({
      title,
      description: description || "",
      slug,
      content: content || "",
      tags,
      image,
      link,
      locale: publishLocale,
    });
    if (error) return { error: error.message };
    revalidatePath("/");
    revalidatePath(`/${locale}/projects`);
    revalidatePath(`/${locale}/admin/projects`);
    return { success: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Unknown error" };
  }
}

export async function updateProject(
  locale: string,
  id: string,
  formData: FormData
): Promise<{ success?: boolean; error?: string }> {
  if (!(await requireAdmin())) return { error: "Unauthorized" };
  try {
    const supabase = await createClient();
    if (!supabase) return { error: "Service unavailable" };
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const slug = formData.get("slug") as string;
    const content = (formData.get("content") as string) || "";
    const tagsStr = formData.get("tags") as string;
    const tags = tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const image = (formData.get("image") as string) || null;
    const link = (formData.get("link") as string) || null;
    const publishLocale = ((formData.get("locale") as string) || "zh") as "zh" | "en";

    const { error } = await supabase
      .from("projects")
      .update({
        title,
        description: description || "",
        slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
        content: content || "",
        tags,
        image,
        link,
        locale: publishLocale,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/");
    revalidatePath(`/${locale}/projects`);
    revalidatePath(`/${locale}/admin/projects`);
    return { success: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Unknown error" };
  }
}

export async function deleteProject(
  locale: string,
  id: string,
  _formData?: FormData
): Promise<void> {
  if (!(await requireAdmin())) return;
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("projects").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath(`/${locale}/projects`);
  revalidatePath(`/${locale}/admin/projects`);
}

export async function getProjectForEdit(id: string): Promise<ProjectRow | null> {
  if (!(await requireAdmin())) return null;
  const supabase = await createClient();
  return getProjectById(supabase, id);
}
