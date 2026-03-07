import { createClient } from "@/lib/supabase/server";
import { getProjectsForAdmin } from "@/lib/supabase/queries/projects";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { ProjectsTable } from "@/components/admin/ProjectsTable";
import { deleteProject, updateProject } from "../actions/projects";
import { AdminProjectsFilters } from "@/components/admin/AdminProjectsFilters";
import { NewProjectButton } from "@/components/admin/NewProjectButton";

export default async function AdminProjectsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string }>;
}) {
  const { locale } = await params;
  const { search } = await searchParams;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const projects = await getProjectsForAdmin(supabase, {
    search: search ?? "",
  });

  return (
    <main className="flex gap-4 min-w-[750px] min-h-0 flex-1 flex-col overflow-hidden">
      <div className="pt-4 mb-3 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-heading text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
          {dict.admin.projects}
        </h1>
        <NewProjectButton locale={locale} dict={dict} />
      </div>

      <div className="shrink-0">
        <AdminProjectsFilters
          locale={locale}
          dict={dict}
          search={search ?? ""}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-auto mt-3">
        <ProjectsTable
          projects={projects.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
          }))}
          locale={locale}
          dict={dict}
          deleteProject={deleteProject}
          updateProject={updateProject}
        />
      </div>
    </main>
  );
}
