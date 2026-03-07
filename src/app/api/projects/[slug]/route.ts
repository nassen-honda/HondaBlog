import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProjectBySlug } from "@/lib/supabase/queries/projects";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const locale = new URL(request.url).searchParams.get("locale") ?? "zh";
  const supabase = await createClient();
  const project = await getProjectBySlug(supabase, slug, locale);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}
