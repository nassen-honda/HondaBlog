"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { CommentEntityType } from "@/lib/supabase/queries/comments";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";

export function CommentForm({
  user,
  entityType,
  entityId,
  locale,
  dict,
  createComment,
}: {
  user: User | null;
  entityType: CommentEntityType;
  entityId: string;
  locale: string;
  dict: Dictionary;
  createComment: (
    locale: string,
    entityType: CommentEntityType,
    entityId: string,
    content: string
  ) => Promise<{ success?: boolean; error?: string }>;
}) {
  const [content, setContent] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError(null);
    const trimmed = content.trim();
    if (!trimmed) return;
    setPending(true);
    showGlobalLoading();
    try {
      const result = await createComment(locale, entityType, entityId, trimmed);
      if (result?.error) {
        setError(result.error);
        return;
      }
      setContent("");
      router.refresh();
    } finally {
      setPending(false);
      hideGlobalLoading();
    }
  }

  if (!user) {
    return (
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
        <Link
          href={`/${locale}/login`}
          className="text-system-blue hover:underline cursor-pointer"
        >
          {dict.comments.loginToComment}
        </Link>
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="comment-content" className="sr-only">
        {dict.comments.addComment}
      </label>
      <textarea
        id="comment-content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={dict.comments.addComment}
        rows={3}
        className="input-base placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark"
        disabled={pending}
      />
      <button
        type="submit"
        disabled={pending || !content.trim()}
        className="rounded-xl py-2 px-4 text-sm font-medium bg-system-blue text-white hover:opacity-90 disabled:opacity-60 transition-opacity duration-200 cursor-pointer"
      >
        {pending ? dict.admin.saving : dict.comments.submitComment}
      </button>
    </form>
  );
}
