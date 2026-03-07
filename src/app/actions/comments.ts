"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/supabase/auth";
import type { CommentEntityType } from "@/lib/supabase/queries/comments";

export async function createComment(
  locale: string,
  entityType: CommentEntityType,
  entityId: string,
  content: string
): Promise<{ success?: boolean; error?: string }> {
  const user = await getCurrentUser();
  if (!user) return { error: "Unauthorized" };
  const trimmed = content?.trim();
  if (!trimmed) return { error: "Content required" };

  const supabase = await createClient();
  if (!supabase) return { error: "Service unavailable" };
  const { error } = await supabase.from("comments").insert({
    entity_type: entityType,
    entity_id: entityId,
    user_id: user.id,
    content: trimmed,
  });
  if (error) return { error: error.message };
  revalidatePath(`/${locale}/blog`);
  revalidatePath(`/${locale}/projects`);
  return { success: true };
}

export async function deleteComment(
  locale: string,
  commentId: string
): Promise<{ success?: boolean; error?: string }> {
  const user = await getCurrentUser();
  if (!user) return { error: "Unauthorized" };

  const supabase = await createClient();
  if (!supabase) return { error: "Service unavailable" };
  const { data: comment, error: fetchError } = await supabase
    .from("comments")
    .select("user_id")
    .eq("id", commentId)
    .single();
  if (fetchError || !comment) return { error: "Comment not found" };
  if (comment.user_id !== user.id) {
    const { getCurrentUserRole } = await import("@/lib/supabase/auth");
    const role = await getCurrentUserRole();
    if (role !== "admin") return { error: "Forbidden" };
  }

  const { error } = await supabase.from("comments").delete().eq("id", commentId);
  if (error) return { error: error.message };
  revalidatePath(`/${locale}/blog`);
  revalidatePath(`/${locale}/projects`);
  return { success: true };
}
