"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, Trash2 } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { ProjectRow } from "@/lib/supabase/queries/projects";
import { localeNames } from "@/i18n/config";
import { MODAL_OVERLAY_CLASS, MODAL_BACKDROP_CLASS, MODAL_CONTENT_CLASS } from "@/constants";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";
import { useMessageBox } from "@/components/ui/MessageBox";
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const requiredMark = <span className="text-red-500 dark:text-red-400" aria-hidden>*</span>;
const SUBMIT_THROTTLE_MS = 600;

export function EditProjectModal({
  locale,
  id,
  project,
  dict,
  onClose,
  updateProjectAction,
  deleteProjectAction,
}: {
  locale: string;
  id: string;
  project: ProjectRow;
  dict: Dictionary;
  onClose: () => void;
  updateProjectAction: (locale: string, id: string, formData: FormData) => Promise<{ success?: boolean; error?: string }>;
  deleteProjectAction: (locale: string, id: string) => Promise<void>;
}) {
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();
  const messageBox = useMessageBox();
  const [pending, setPending] = useState(false);
  const [deletePending, setDeletePending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runSubmit(e.currentTarget);
  }

  const runSubmit = useThrottledCallback(async (form: HTMLFormElement) => {
    setError(null);
    setPending(true);
    showGlobalLoading();
    const formData = new FormData(form);
    try {
      const result = await updateProjectAction(locale, id, formData);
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
      message: dict.admin.confirmDeleteProject.replace("{title}", project.title),
      confirmLabel: dict.admin.delete,
      cancelLabel: dict.common.cancel,
      danger: true,
    });
    if (!ok) return;
    setDeletePending(true);
    showGlobalLoading();
    try {
      await deleteProjectAction(locale, id);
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
      aria-labelledby="edit-project-title"
    >
      <div className={MODAL_BACKDROP_CLASS} aria-hidden onClick={onClose} />
      <div className={MODAL_CONTENT_CLASS}>
        {/* Fixed header */}
        <header className="flex shrink-0 items-center justify-between border-b border-black/10 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/5">
          <h2 id="edit-project-title" className="font-heading text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            {dict.admin.edit} — {project.title}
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
                  <label htmlFor="edit-project-title" className="label-base">{dict.admin.title} {requiredMark}</label>
                  <input id="edit-project-title" name="title" defaultValue={project.title} required className="input-base" />
                </div>
                <div>
                  <label htmlFor="edit-project-description" className="label-base">{dict.admin.description} {requiredMark}</label>
                  <textarea id="edit-project-description" name="description" defaultValue={project.description} rows={2} required className="input-base" />
                </div>
                <div>
                  <label htmlFor="edit-project-slug" className="label-base">{dict.admin.slug} {requiredMark}</label>
                  <input id="edit-project-slug" name="slug" defaultValue={project.slug} required className="input-base" />
                </div>
                <div>
                  <label htmlFor="edit-project-locale" className="label-base">{dict.admin.publishLanguage} {requiredMark}</label>
                  <select id="edit-project-locale" name="locale" required className="input-base cursor-pointer w-full max-w-[12rem]" defaultValue={project.locale}>
                    {(Object.entries(localeNames) as [keyof typeof localeNames, string][]).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="edit-project-tags" className="label-base">{dict.admin.tags} {requiredMark}</label>
                  <input id="edit-project-tags" name="tags" defaultValue={project.tags.join(", ")} required className="input-base" placeholder="a, b, c" />
                </div>
                <div>
                  <label htmlFor="edit-project-image" className="label-base">{dict.admin.image} {requiredMark}</label>
                  <input id="edit-project-image" name="image" type="url" defaultValue={project.image ?? ""} required className="input-base" placeholder="https://i.imgur.com/xxx.png" />
                </div>
                <div>
                  <label htmlFor="edit-project-link" className="label-base">{dict.admin.link} {requiredMark}</label>
                  <input id="edit-project-link" name="link" type="url" defaultValue={project.link ?? ""} required className="input-base" placeholder="https://..." />
                </div>
              </div>
              <div className="flex min-h-0 flex-col">
                <label htmlFor="edit-project-content" className="label-base">{dict.admin.content} {requiredMark}</label>
                <textarea
                  id="edit-project-content"
                  name="content"
                  defaultValue={project.content ?? ""}
                  required
                  className="input-base font-mono text-sm min-h-0 flex-1 resize-none"
                  style={{ minHeight: "10rem" }}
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
