"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Comment } from "@/lib/supabase/queries/comments";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";
import { useMessageBox } from "@/components/ui/MessageBox";

export function CommentList({
  comments,
  currentUserId,
  isAdmin,
  locale,
  dict,
  deleteComment,
}: {
  comments: Comment[];
  currentUserId: string | null;
  isAdmin: boolean;
  locale: string;
  dict: Dictionary;
  deleteComment: (locale: string, commentId: string) => Promise<{ success?: boolean; error?: string }>;
}) {
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();
  const messageBox = useMessageBox();

  async function handleDelete(commentId: string) {
    if (!dict.comments.confirmDeleteComment) return;
    const ok = await messageBox.confirm({
      message: dict.comments.confirmDeleteComment,
      confirmLabel: dict.comments.deleteComment,
      cancelLabel: dict.common.cancel,
      danger: true,
    });
    if (!ok) return;
    showGlobalLoading();
    try {
      await deleteComment(locale, commentId);
      router.refresh();
    } finally {
      hideGlobalLoading();
    }
  }

  function canDelete(comment: Comment) {
    return currentUserId && (comment.user_id === currentUserId || isAdmin);
  }

  if (comments.length === 0) {
    return (
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
        {dict.comments.noComments}
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {comments.map((c) => (
        <li
          key={c.id}
          className="rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                {c.author_email ?? "—"}
              </p>
              <time
                dateTime={c.created_at}
                className="text-xs text-text-muted-light dark:text-text-muted-dark"
              >
                {new Date(c.created_at).toLocaleString(locale === "zh" ? "zh-CN" : "en-US")}
              </time>
              <p className="mt-2 text-sm text-text-primary-light dark:text-text-primary-dark whitespace-pre-wrap">
                {c.content}
              </p>
            </div>
            {canDelete(c) && (
              <button
                type="button"
                onClick={() => handleDelete(c.id)}
                className="shrink-0 rounded p-1.5 text-text-muted-light dark:text-text-muted-dark hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 cursor-pointer"
                aria-label={dict.comments.deleteComment}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
