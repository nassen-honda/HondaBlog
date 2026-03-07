"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PostRow } from "@/lib/supabase/queries/posts";
import { getPostForEdit } from "@/app/[locale]/admin/actions/posts";
import { EditPostModal } from "@/components/admin/EditPostModal";
import { useMessageBox } from "@/components/ui/MessageBox";

type PostItem = {
  id: string;
  title: string;
  slug: string;
  date: string;
  status: string;
  locale: string;
};

export function PostsTable({
  posts,
  locale,
  dict,
  deletePost,
  updatePost,
}: {
  posts: PostItem[];
  locale: string;
  dict: Dictionary;
  deletePost: (locale: string, id: string) => Promise<void>;
  updatePost: (locale: string, id: string, formData: FormData) => Promise<{ success?: boolean; error?: string }>;
}) {
  const router = useRouter();
  const messageBox = useMessageBox();
  const [editPost, setEditPost] = useState<PostRow | null>(null);
  const [loadingEditId, setLoadingEditId] = useState<string | null>(null);

  async function handleEditClick(id: string) {
    setLoadingEditId(id);
    const post = await getPostForEdit(id);
    setLoadingEditId(null);
    if (post) setEditPost(post);
  }

  async function handleDelete(id: string, title: string) {
    const message = dict.admin.confirmDeletePost.replace("{title}", title);
    const ok = await messageBox.confirm({
      message,
      confirmLabel: dict.admin.delete,
      cancelLabel: dict.common.cancel,
      danger: true,
    });
    if (!ok) return;
    await deletePost(locale, id);
    router.refresh();
  }

  if (posts.length === 0) {
    return (
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark py-8">
        {dict.admin.noPosts}
      </p>
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="sticky top-0 z-10 bg-white dark:bg-[#0f0f10] shadow-[0_1px_0_0_rgba(0,0,0,0.1)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.08)]">
            <tr className="border-b border-black/10 dark:border-white/10">
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                {dict.admin.title}
              </th>
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                {dict.admin.slug}
              </th>
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                {dict.admin.date}
              </th>
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                {dict.admin.publishLanguage}
              </th>
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                {dict.admin.status}
              </th>
              <th className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark w-24">
                {" "}
              </th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr
                key={p.id}
                className="border-b border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
              >
                <td className="px-4 py-3 font-medium text-text-primary-light dark:text-text-primary-dark">
                  {p.title}
                </td>
                <td className="px-4 py-3 text-text-muted-light dark:text-text-muted-dark">
                  {p.slug}
                </td>
                <td className="px-4 py-3 text-text-muted-light dark:text-text-muted-dark">
                  {p.date}
                </td>
                <td className="px-4 py-3 text-text-muted-light dark:text-text-muted-dark">
                  {p.locale}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      p.status === "published"
                        ? "text-green-600 dark:text-green-400"
                        : "text-text-muted-light dark:text-text-muted-dark"
                    }
                  >
                    {p.status === "published"
                      ? dict.admin.statusPublished
                      : dict.admin.statusDraft}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditClick(p.id)}
                      disabled={loadingEditId === p.id}
                      className="rounded p-1.5 text-text-muted-light dark:text-text-muted-dark hover:bg-black/10 dark:hover:bg-white/10 hover:text-system-blue transition-colors duration-200 cursor-pointer disabled:opacity-60"
                      aria-label={dict.admin.edit}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id, p.title)}
                      className="rounded p-1.5 text-text-muted-light dark:text-text-muted-dark hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 cursor-pointer"
                      aria-label={dict.admin.delete}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editPost && (
        <EditPostModal
          locale={locale}
          id={editPost.id}
          post={editPost}
          dict={dict}
          onClose={() => setEditPost(null)}
          updatePostAction={updatePost}
          deletePostAction={deletePost}
        />
      )}
    </>
  );
}
