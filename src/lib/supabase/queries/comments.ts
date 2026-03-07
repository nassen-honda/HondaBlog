import type { SupabaseClient } from "@supabase/supabase-js";

export type CommentEntityType = "post" | "project";

export interface Comment {
  id: string;
  entity_type: CommentEntityType;
  entity_id: string;
  user_id: string;
  content: string;
  created_at: string;
  author_email?: string | null;
}

export async function getComments(
  supabase: SupabaseClient | null,
  entityType: CommentEntityType,
  entityId: string
): Promise<Comment[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("comments")
    .select(`
      id,
      entity_type,
      entity_id,
      user_id,
      content,
      created_at
    `)
    .eq("entity_type", entityType)
    .eq("entity_id", entityId)
    .order("created_at", { ascending: true });

  if (error) return [];

  const comments = (data ?? []) as Omit<Comment, "author_email">[];
  const userIds = [...new Set(comments.map((c) => c.user_id))];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("id, email")
    .in("id", userIds);
  const emailByUserId = new Map(
    (profilesData ?? []).map((p: { id: string; email?: string | null }) => [p.id, p.email ?? null])
  );

  return comments.map((row) => ({
    ...row,
    author_email: emailByUserId.get(row.user_id) ?? null,
  }));
}
