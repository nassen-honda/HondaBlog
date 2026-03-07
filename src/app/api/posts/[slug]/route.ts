import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getPostBySlug } from "@/lib/supabase/queries/posts";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = await createClient();
  const post = await getPostBySlug(supabase, slug);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}
