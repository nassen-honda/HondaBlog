import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getComments } from "@/lib/supabase/queries/comments";
import type { CommentEntityType } from "@/lib/supabase/queries/comments";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get("entityType") as CommentEntityType | null;
  const entityId = searchParams.get("entityId");
  if (!entityType || !entityId || !["post", "project"].includes(entityType)) {
    return NextResponse.json(
      { error: "entityType and entityId required (entityType: post | project)" },
      { status: 400 }
    );
  }
  const supabase = await createClient();
  const comments = await getComments(supabase, entityType, entityId);
  return NextResponse.json(comments);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: { entityType?: string; entityId?: string; content?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const { entityType, entityId, content } = body;
  if (!entityType || !entityId || !["post", "project"].includes(entityType)) {
    return NextResponse.json(
      { error: "entityType (post|project) and entityId required" },
      { status: 400 }
    );
  }
  const trimmed = typeof content === "string" ? content.trim() : "";
  if (!trimmed) return NextResponse.json({ error: "content required" }, { status: 400 });

  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  const { data, error } = await supabase
    .from("comments")
    .insert({
      entity_type: entityType,
      entity_id: entityId,
      user_id: user.id,
      content: trimmed,
    })
    .select("id, entity_type, entity_id, user_id, content, created_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
