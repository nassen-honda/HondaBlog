import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getPostsForAdmin } from "@/lib/supabase/queries/posts";
import { getProjectsForAdmin } from "@/lib/supabase/queries/projects";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { FileText, FolderKanban } from "lucide-react";

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const [postsResult, projectsResult] = await Promise.all([
    getPostsForAdmin(supabase, { page: 1, pageSize: 20 }),
    getProjectsForAdmin(supabase, { page: 1, pageSize: 20 }),
  ]);
  const totalPosts = postsResult.total;
  const publishedPosts = postsResult.items.filter((p) => p.status === "published").length;
  const totalProjects = projectsResult.total;
  const recentPosts = postsResult.items.slice(0, 3);
  const recentProjects = projectsResult.items.slice(0, 3);

  return (
    <main className="flex gap-4 h-full min-w-[750px] min-h-0 flex-col overflow-hidden">
      <div className="pt-4 mb-2 flex shrink-0 items-center justify-between">
        <h1 className="font-heading text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
          {dict.admin.dashboard}
        </h1>
      </div>

      <div className="grid shrink-0 gap-2 sm:grid-cols-3 mb-3">
        <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 p-4 transition-colors duration-200 hover:border-black/15 dark:hover:border-white/15">
          <p className="text-[11px] text-text-muted-light dark:text-text-muted-dark mb-0.5">
            {dict.admin.totalPosts}
          </p>
          <p className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            {totalPosts}
          </p>
        </div>
        <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 p-2.5 transition-colors duration-200 hover:border-black/15 dark:hover:border-white/15">
          <p className="text-[11px] text-text-muted-light dark:text-text-muted-dark mb-0.5">
            {dict.admin.publishedPosts}
          </p>
          <p className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            {publishedPosts}
          </p>
        </div>
        <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 p-2.5 transition-colors duration-200 hover:border-black/15 dark:hover:border-white/15">
          <p className="text-[11px] text-text-muted-light dark:text-text-muted-dark mb-0.5">
            {dict.admin.totalProjects}
          </p>
          <p className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            {totalProjects}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap gap-2 mb-3">
        <Link
          href={`/${locale}/admin/posts`}
          className="flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 bg-system-blue px-3 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 cursor-pointer"
        >
          <FileText className="h-4 w-4 shrink-0" aria-hidden />
          {dict.admin.managePosts}
        </Link>
        <Link
          href={`/${locale}/admin/projects`}
          className="flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 bg-system-blue px-3 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 cursor-pointer"
        >
          <FolderKanban className="h-4 w-4 shrink-0" aria-hidden />
          {dict.admin.manageProjects}
        </Link>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-2 overflow-hidden">
        <section className="flex min-h-0 flex-col overflow-hidden">
          <h2 className="font-heading shrink-0 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-3">
            {dict.admin.recentPosts}
          </h2>
          {recentPosts.length === 0 ? (
            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
              {dict.admin.noPosts}
            </p>
          ) : (
            <ul className="flex flex-col min-h-0 space-y-1 overflow-hidden">
              {recentPosts.map((p) => (
                <li key={p.id} className="shrink-0">
                  <Link
                    href={`/${locale}/admin/posts`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-black/10 dark:border-white/10 px-2.5 py-3.5 text-xs text-text-primary-light dark:text-text-primary-dark bg-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="truncate font-medium">{p.title}</span>
                    <span className="shrink-0 text-[10px] text-text-muted-light dark:text-text-muted-dark">
                      {p.status === "published"
                        ? dict.admin.statusPublished
                        : dict.admin.statusDraft} · {p.date}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="flex min-h-0 flex-col overflow-hidden">
          <h2 className="font-heading shrink-0 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-3">
            {dict.admin.recentProjects}
          </h2>
          {recentProjects.length === 0 ? (
            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
              {dict.admin.noProjects}
            </p>
          ) : (
            <ul className="flex flex-col min-h-0 space-y-1 overflow-hidden">
              {recentProjects.map((p) => (
                <li key={p.id} className="shrink-0">
                  <Link
                    href={`/${locale}/admin/projects`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-black/10 dark:border-white/10 px-2.5 py-3.5 text-xs text-text-primary-light dark:text-text-primary-dark bg-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="truncate font-medium">{p.title}</span>
                    <span className="shrink-0 text-[10px] text-text-muted-light dark:text-text-muted-dark">
                      {p.slug}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
