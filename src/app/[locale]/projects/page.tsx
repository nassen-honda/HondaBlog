import { createClient } from "@/lib/supabase/server";
import { getProjectsPage } from "@/lib/supabase/queries/projects";
import { ProjectsListInfinite } from "@/components/projects/ProjectsListInfinite";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

const PAGE_SIZE = 12;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.projects.title,
    description: dict.projects.subtitle,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const { items: initialProjects, hasMore: initialHasMore } = await getProjectsPage(
    supabase,
    locale,
    1,
    PAGE_SIZE
  );

  return (
    <main className="min-h-screen pt-12 pb-20 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="section-heading font-heading text-text-primary-light dark:text-text-primary-dark mb-6 text-3xl font-bold">
          {dict.projects.title}
        </h1>
        <ProjectsListInfinite
          initialProjects={initialProjects}
          initialHasMore={initialHasMore}
          locale={locale as Locale}
          dict={dict}
        />
      </div>
    </main>
  );
}
