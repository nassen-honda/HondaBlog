import { createClient } from "@/lib/supabase/server";
import { getProjects } from "@/lib/supabase/queries/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/layout/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export async function ProjectShowcase({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const supabase = await createClient();
  const projects = await getProjects(supabase);
  const featured = projects.slice(0, 3);

  return (
    <section
      className="py-16 md:py-20 px-4 md:px-6"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-heading"
          title={dict.home.sectionProjects}
          linkLabel={dict.home.viewAll}
          href={`/${locale}/projects`}
        />
        <div className="grid w-full grid-cols-1 gap-5 md:gap-6 items-stretch">
          {featured.map((project, i) => (
            <div key={project.slug} className="min-h-0 w-full flex">
              <ProjectCard project={project} locale={locale} featured={i === 0} />
            </div>
          ))}
        </div>
        {featured.length === 0 && (
          <p className="text-text-muted-light dark:text-text-muted-dark text-center py-16 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5">
            {dict.home.noProjects}
          </p>
        )}
      </div>
    </section>
  );
}
