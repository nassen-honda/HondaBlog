"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/auth";
import { getPostById } from "@/lib/supabase/queries/posts";
import { generateUniqueSlug } from "@/lib/slug";
import type { PostRow } from "@/lib/supabase/queries/posts";

export async function createPost(
  locale: string,
  formData: FormData
): Promise<{ success?: boolean; error?: string }> {
  if (!(await requireAdmin())) return { error: "Unauthorized" };
  try {
    const supabase = await createClient();
    if (!supabase) return { error: "Service unavailable" };
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const content = formData.get("content") as string;
    const tagsStr = formData.get("tags") as string;
    const tags = tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const date = (formData.get("date") as string) || new Date().toISOString().slice(0, 10);
    const status = (formData.get("status") as string) || "draft";
    const publishLocale = ((formData.get("locale") as string) || "zh") as "zh" | "en";

    const slug = await generateUniqueSlug(supabase, "posts", title, publishLocale);

    const { error } = await supabase.from("posts").insert({
      title,
      description: description || "",
      slug,
      content: content || "",
      tags,
      date,
      status: status === "published" ? "published" : "draft",
      locale: publishLocale,
    });
    if (error) return { error: error.message };
    revalidatePath("/");
    revalidatePath(`/${locale}/blog`);
    revalidatePath(`/${locale}/admin/posts`);
    return { success: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Unknown error" };
  }
}

export async function updatePost(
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
    const content = formData.get("content") as string;
    const tagsStr = formData.get("tags") as string;
    const tags = tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
    const date = (formData.get("date") as string) || new Date().toISOString().slice(0, 10);
    const status = (formData.get("status") as string) || "draft";
    const publishLocale = ((formData.get("locale") as string) || "zh") as "zh" | "en";

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        description: description || "",
        slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
        content: content || "",
        tags,
        date,
        status: status === "published" ? "published" : "draft",
        locale: publishLocale,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/");
    revalidatePath(`/${locale}/blog`);
    revalidatePath(`/${locale}/admin/posts`);
    return { success: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Unknown error" };
  }
}

export async function deletePost(
  locale: string,
  id: string,
  _formData?: FormData
): Promise<void> {
  if (!(await requireAdmin())) return;
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("posts").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath(`/${locale}/blog`);
  revalidatePath(`/${locale}/admin/posts`);
}

export async function getPostForEdit(id: string): Promise<PostRow | null> {
  if (!(await requireAdmin())) return null;
  const supabase = await createClient();
  return getPostById(supabase, id);
}
