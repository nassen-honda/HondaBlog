import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProjectBySlug } from "@/lib/supabase/queries/projects";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = await createClient();
  const project = await getProjectBySlug(supabase, slug);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}
