"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, FileUp, Trash2 } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PostRow } from "@/lib/supabase/queries/posts";
import { localeNames } from "@/i18n/config";
import { MODAL_OVERLAY_CLASS, MODAL_BACKDROP_CLASS, MODAL_CONTENT_CLASS } from "@/constants";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";
import { useMessageBox } from "@/components/ui/MessageBox";
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const requiredMark = <span className="text-red-500 dark:text-red-400" aria-hidden>*</span>;
const SUBMIT_THROTTLE_MS = 600;

export function EditPostModal({
  locale,
  id,
  post,
  dict,
  onClose,
  updatePostAction,
  deletePostAction,
}: {
  locale: string;
  id: string;
  post: PostRow;
  dict: Dictionary;
  onClose: () => void;
  updatePostAction: (locale: string, id: string, formData: FormData) => Promise<{ success?: boolean; error?: string }>;
  deletePostAction: (locale: string, id: string) => Promise<void>;
}) {
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();
  const messageBox = useMessageBox();
  const [pending, setPending] = useState(false);
  const [deletePending, setDeletePending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !file.name.toLowerCase().endsWith(".md")) return;
    const text = await file.text();
    if (contentRef.current) contentRef.current.value = text;
    e.target.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runSubmit(e.currentTarget);
  }

  const runSubmit = useThrottledCallback(async (form: HTMLFormElement) => {
    setError(null);
    setPending(true);
    showGlobalLoading();
    const formData = new FormData(form);
    const content = contentRef.current?.value ?? formData.get("content");
    if (content) formData.set("content", content as string);
    try {
      const result = await updatePostAction(locale, id, formData);
      if (result?.error) {
        setError(result.error);
        return;
      }
      onClose();
      router.refresh();
    } finally {
      setPending(false);
      hideGlobalLoading();
    }
  }, SUBMIT_THROTTLE_MS);

  async function handleDelete() {
    const ok = await messageBox.confirm({
      message: dict.admin.confirmDeletePost.replace("{title}", post.title),
      confirmLabel: dict.admin.delete,
      cancelLabel: dict.common.cancel,
      danger: true,
    });
    if (!ok) return;
    setDeletePending(true);
    showGlobalLoading();
    try {
      await deletePostAction(locale, id);
      onClose();
      router.refresh();
    } finally {
      setDeletePending(false);
      hideGlobalLoading();
    }
  }

  return (
    <div
      className={MODAL_OVERLAY_CLASS}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-post-title"
    >
      <div className={MODAL_BACKDROP_CLASS} aria-hidden onClick={onClose} />
      <div className={MODAL_CONTENT_CLASS}>
        {/* Fixed header */}
        <header className="flex shrink-0 items-center justify-between border-b border-black/10 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/5">
          <h2 id="edit-post-title" className="font-heading text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            {dict.admin.edit} — {post.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-text-muted-light dark:text-text-muted-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
            aria-label={dict.nav.closeMenu}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-1 min-h-0 flex-col overflow-hidden">
          {/* Body: one-screen, no scroll */}
          <div className="flex-1 min-h-0 overflow-hidden p-4">
            {error && (
              <p className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400" role="alert">
                {error}
              </p>
            )}
            <div className="grid h-full min-h-0 grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="flex flex-col gap-3 overflow-hidden">
                <div>
                  <label htmlFor="edit-post-title" className="label-base">{dict.admin.title} {requiredMark}</label>
                  <input id="edit-post-title" name="title" defaultValue={post.title} required className="input-base" />
                </div>
                <div>
                  <label htmlFor="edit-post-description" className="label-base">{dict.admin.description} {requiredMark}</label>
                  <textarea id="edit-post-description" name="description" defaultValue={post.description} rows={2} required className="input-base" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label htmlFor="edit-post-slug" className="label-base">{dict.admin.slug} {requiredMark}</label>
                    <input id="edit-post-slug" name="slug" defaultValue={post.slug} required className="input-base" />
                  </div>
                  <div>
                    <label htmlFor="edit-post-date" className="label-base">{dict.admin.date} {requiredMark}</label>
                    <input id="edit-post-date" name="date" type="date" defaultValue={post.date} required className="input-base" />
                  </div>
                  <div>
                    <label htmlFor="edit-post-status" className="label-base">{dict.admin.status} {requiredMark}</label>
                    <select id="edit-post-status" name="status" defaultValue={post.status} required className="input-base cursor-pointer">
                      <option value="draft">{dict.admin.statusDraft}</option>
                      <option value="published">{dict.admin.statusPublished}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="edit-post-locale" className="label-base">{dict.admin.publishLanguage} {requiredMark}</label>
                  <select id="edit-post-locale" name="locale" required className="input-base cursor-pointer w-full max-w-[12rem]" defaultValue={post.locale}>
                    {(Object.entries(localeNames) as [keyof typeof localeNames, string][]).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="edit-post-tags" className="label-base">{dict.admin.tags} {requiredMark}</label>
                  <input id="edit-post-tags" name="tags" defaultValue={post.tags.join(", ")} required className="input-base" placeholder="a, b, c" />
                </div>
              </div>
              <div className="flex min-h-0 flex-col">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label htmlFor="edit-post-content" className="label-base mb-0">{dict.admin.content} {requiredMark}</label>
                  <input ref={fileInputRef} type="file" accept=".md" className="hidden" onChange={handleFileChange} />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/20 px-2.5 py-1.5 text-xs font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <FileUp className="h-3.5 w-3.5" aria-hidden />
                    {dict.admin.uploadMdFile}
                  </button>
                </div>
                <textarea
                  ref={contentRef}
                  id="edit-post-content"
                  name="content"
                  defaultValue={post.content}
                  required
                  className="input-base font-mono text-sm min-h-0 flex-1 resize-none"
                  style={{ minHeight: "12rem" }}
                />
              </div>
            </div>
          </div>

          {/* Fixed footer */}
          <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-black/10 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/5">
            <button
              type="button"
              onClick={handleDelete}
              disabled={deletePending}
              className="inline-flex items-center gap-2 rounded-lg border border-red-500/50 px-4 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4 shrink-0" aria-hidden />
              {dict.admin.delete}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-black/10 dark:border-white/20 px-4 py-2.5 text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-system-blue px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60 cursor-pointer transition-opacity"
            >
              {pending ? dict.admin.saving : dict.admin.save}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
