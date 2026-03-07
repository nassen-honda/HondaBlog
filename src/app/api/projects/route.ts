import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProjectsPage } from "@/lib/supabase/queries/projects";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") ?? "zh";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get("pageSize") ?? "12", 10) || 12));
  const supabase = await createClient();
  const { items, hasMore } = await getProjectsPage(supabase, locale, page, pageSize);
  return NextResponse.json({ items, hasMore });
}
