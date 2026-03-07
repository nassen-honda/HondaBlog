import { createClient } from "@/lib/supabase/server";
import { getProjects } from "@/lib/supabase/queries/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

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
  const projects = await getProjects(supabase);

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="section-heading font-heading text-text-primary-light dark:text-text-primary-dark mb-2">
          <span className="section-heading-prefix" aria-hidden>⟩</span>
          {dict.projects.title}
        </h1>
        <p className="text-text-muted-light dark:text-text-muted-dark mb-12">
          {dict.projects.subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale as Locale} />
          ))}
        </div>
      </div>
    </main>
  );
}
