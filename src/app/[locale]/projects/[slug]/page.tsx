import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { createClient } from "@/lib/supabase/server";
import { getProjectBySlug } from "@/lib/supabase/queries/projects";
import { getComments } from "@/lib/supabase/queries/comments";
import { getCurrentUser, getCurrentUserRole } from "@/lib/supabase/auth";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { CommentList } from "@/components/comments/CommentList";
import { CommentForm } from "@/components/comments/CommentForm";
import { createComment, deleteComment } from "@/app/actions/comments";
import { ExternalLink } from "lucide-react";

const placeholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450' fill='none'%3E%3Crect width='800' height='450' fill='%231a1a1c'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23a1a1aa' font-size='16' font-family='sans-serif'%3EProject%3C/text%3E%3C/svg%3E";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const supabase = await createClient();
  const project = await getProjectBySlug(supabase, slug, locale);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const project = await getProjectBySlug(supabase, slug, locale);
  if (!project) notFound();

  const [contentResult, comments, user, role] = await Promise.all([
    project.content
      ? compileMDX({
          source: project.content,
          options: { parseFrontmatter: false },
        })
      : Promise.resolve(null),
    getComments(supabase, "project", project.id),
    getCurrentUser(),
    getCurrentUserRole(),
  ]);
  const content = contentResult?.content ?? null;

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 md:px-6">
      <div className="mx-auto max-w-3xl">
        <article>
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-surface-light">
            {/* Use unoptimized so external URLs (e.g. Imgur) are not proxied; use direct image links (i.imgur.com/xxx.png) not album links (imgur.com/a/xxx) */}
            <Image
              src={project.image ?? placeholder}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <header className="mt-8">
            <h1 className="font-heading text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
              {project.title}
            </h1>
            <p className="mt-3 text-text-muted-light dark:text-text-muted-dark">
              {project.description}
            </p>
            {project.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-system-blue/10 text-system-blue border border-system-blue/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-system-blue px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity duration-200 cursor-pointer"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                {dict.comments.visitProject}
              </a>
            )}
          </header>
          {content && (
            <div className="prose-content">
              {content}
            </div>
          )}
        </article>

        <section className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
          <h2 className="font-heading text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-4">
            {dict.comments.comments}
          </h2>
          <CommentForm
            user={user}
            entityType="project"
            entityId={project.id}
            locale={locale}
            dict={dict}
            createComment={createComment}
          />
          <div className="mt-6">
            <CommentList
              comments={comments}
              currentUserId={user?.id ?? null}
              isAdmin={role === "admin"}
              locale={locale}
              dict={dict}
              deleteComment={deleteComment}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
