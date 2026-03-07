import { createClient } from "@/lib/supabase/server";
import { getPostsForAdmin } from "@/lib/supabase/queries/posts";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { PostsTable } from "@/components/admin/PostsTable";
import { deletePost, updatePost } from "../actions/posts";
import { AdminPostsFilters } from "@/components/admin/AdminPostsFilters";
import { NewPostButton } from "@/components/admin/NewPostButton";

export default async function AdminPostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; status?: string }>;
}) {
  const { locale } = await params;
  const { search, status } = await searchParams;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const posts = await getPostsForAdmin(supabase, {
    search: search ?? "",
    status: status ?? "all",
  });

  return (
    <main className="flex gap-4 min-w-[750px] min-h-0 flex-1 flex-col overflow-hidden">
      <div className="pt-4 mb-3 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-heading text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
          {dict.admin.posts}
        </h1>
        <NewPostButton locale={locale} dict={dict} />
      </div>

      <div className="shrink-0">
        <AdminPostsFilters
          locale={locale}
          dict={dict}
          search={search ?? ""}
          status={status ?? "all"}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-auto mt-3">
        <PostsTable
          posts={posts.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
            date: p.date,
            status: p.status,
          }))}
          locale={locale}
          dict={dict}
          deletePost={deletePost}
          updatePost={updatePost}
        />
      </div>
    </main>
  );
}
