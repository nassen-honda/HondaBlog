import { createClient } from "@/lib/supabase/server";
import { getPostsForAdmin } from "@/lib/supabase/queries/posts";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PostsTable } from "@/components/admin/PostsTable";
import { deletePost, updatePost } from "../actions/posts";
import { AdminPostsFilters } from "@/components/admin/AdminPostsFilters";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { NewPostButton } from "@/components/admin/NewPostButton";

const DEFAULT_PAGE_SIZE = 10;

export default async function AdminPostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; status?: string; locale?: string; page?: string }>;
}) {
  const { locale } = await params;
  const { search, status, locale: localeFilter, page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(String(pageParam ?? "1"), 10) || 1);
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const { items: posts, total } = await getPostsForAdmin(supabase, {
    search: search ?? "",
    status: status ?? "all",
    locale: localeFilter ?? "all",
    page,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  const basePath = `/${locale}/admin/posts`;
  const searchParamsForPagination: Record<string, string> = {};
  if (search) searchParamsForPagination.search = search;
  if (status && status !== "all") searchParamsForPagination.status = status;
  if (localeFilter && localeFilter !== "all") searchParamsForPagination.locale = localeFilter;

  return (
    <main className="flex min-h-0 min-w-[750px] flex-1 flex-col overflow-hidden gap-4">
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Link
            href={`/${locale}/admin`}
            className="rounded-lg p-2 text-text-muted-light dark:text-text-muted-dark hover:bg-black/5 dark:hover:bg-white/5 hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
            aria-label={dict.admin.backToPosts}
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
          <h1 className="font-heading text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
            {dict.admin.posts}
          </h1>
        </div>
        <NewPostButton locale={locale} dict={dict} />
      </div>

      <div className="shrink-0">
        <AdminPostsFilters
          locale={locale}
          dict={dict}
          search={search ?? ""}
          status={status ?? "all"}
          localeFilter={localeFilter ?? "all"}
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-auto pb-8">
        <PostsTable
          posts={posts.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
            date: p.date,
            status: p.status,
            locale: p.locale,
          }))}
          locale={locale}
          dict={dict}
          deletePost={deletePost}
          updatePost={updatePost}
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
