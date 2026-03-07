import { createClient } from "@/lib/supabase/server";
import { getProjectsForAdmin } from "@/lib/supabase/queries/projects";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsTable } from "@/components/admin/ProjectsTable";
import { deleteProject, updateProject } from "../actions/projects";
import { AdminProjectsFilters } from "@/components/admin/AdminProjectsFilters";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { NewProjectButton } from "@/components/admin/NewProjectButton";

const DEFAULT_PAGE_SIZE = 10;

export default async function AdminProjectsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; locale?: string; page?: string }>;
}) {
  const { locale } = await params;
  const { search, locale: localeFilter, page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(String(pageParam ?? "1"), 10) || 1);
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const { items: projects, total } = await getProjectsForAdmin(supabase, {
    search: search ?? "",
    locale: localeFilter ?? "all",
    page,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  const basePath = `/${locale}/admin/projects`;
  const searchParamsForPagination: Record<string, string> = {};
  if (search) searchParamsForPagination.search = search;
  if (localeFilter && localeFilter !== "all") searchParamsForPagination.locale = localeFilter;

  return (
    <main className="flex min-h-0 min-w-[750px] flex-1 flex-col overflow-hidden gap-4">
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Link
            href={`/${locale}/admin`}
            className="rounded-lg p-2 text-text-muted-light dark:text-text-muted-dark hover:bg-black/5 dark:hover:bg-white/5 hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
            aria-label={dict.admin.backToProjects}
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
          <h1 className="font-heading text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
            {dict.admin.projects}
          </h1>
        </div>
        <NewProjectButton locale={locale} dict={dict} />
      </div>

      <div className="shrink-0">
        <AdminProjectsFilters
          locale={locale}
          dict={dict}
          search={search ?? ""}
          localeFilter={localeFilter ?? "all"}
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-auto pb-8">
        <ProjectsTable
          projects={projects.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
            locale: p.locale,
          }))}
          locale={locale}
          dict={dict}
          deleteProject={deleteProject}
          updateProject={updateProject}
        />
        <AdminPagination
          locale={locale}
          dict={dict}
          basePath={basePath}
          searchParams={searchParamsForPagination}
          currentPage={page}
          totalItems={total}
          pageSize={DEFAULT_PAGE_SIZE}
        />
      </div>
    </main>
  );
}
