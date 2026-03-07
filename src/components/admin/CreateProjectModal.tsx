"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, FileUp } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { createProject } from "@/app/[locale]/admin/actions/projects";
import { localeNames } from "@/i18n/config";
import {
  MODAL_OVERLAY_CLASS,
  MODAL_BACKDROP_CLASS,
  MODAL_CONTENT_CLASS,
} from "@/constants";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const requiredMark = (
  <span className="text-red-500 dark:text-red-400" aria-hidden>
    *
  </span>
);
const SUBMIT_THROTTLE_MS = 600;

export function CreateProjectModal({
  locale,
  dict,
  onClose,
}: {
  locale: string;
  dict: Dictionary;
  onClose: () => void;
}) {
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } =
    useGlobalLoading();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contentFromFile, setContentFromFile] = useState("");
  const [imageUrl, setImageUrl] = useState("");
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
    setContentFromFile(text);
    if (contentRef.current) contentRef.current.value = text;
    setError(null);
    e.target.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    runSubmit(form);
  }

  const runSubmit = useThrottledCallback(async (form: HTMLFormElement) => {
    setError(null);
    setPending(true);
    showGlobalLoading();
    const formData = new FormData(form);
    const content = contentRef.current?.value ?? formData.get("content");
    if (content) formData.set("content", content as string);
    formData.set("image", imageUrl);
    try {
      const result = await createProject(locale, formData);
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

  return (
    <div
      className={MODAL_OVERLAY_CLASS}
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
    >
      <div className={MODAL_BACKDROP_CLASS} aria-hidden onClick={onClose} />
      <div className={MODAL_CONTENT_CLASS}>
        <header className="flex shrink-0 items-center justify-between border-b border-black/10 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/5">
          <h2
            id="create-project-title"
            className="font-heading text-lg font-semibold text-text-primary-light dark:text-text-primary-dark"
          >
            {dict.admin.newProject}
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

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 min-h-0 flex-col overflow-hidden"
        >
          <div className="flex-1 min-h-0 overflow-hidden p-4">
            {error && (
              <p
                className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400"
                role="alert"
              >
                {error}
              </p>
            )}
            <div className="grid h-full min-h-0 grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="flex flex-col gap-3 p-3 overflow-hidden">
                <div>
                  <label htmlFor="modal-project-title" className="label-base">
                    {dict.admin.title} {requiredMark}
                  </label>
                  <input
                    id="modal-project-title"
                    name="title"
                    required
                    className="input-base"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-project-description"
                    className="label-base"
                  >
                    {dict.admin.description} {requiredMark}
                  </label>
                  <textarea
                    id="modal-project-description"
                    name="description"
                    rows={2}
                    required
                    className="input-base"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="modal-project-locale"
                      className="label-base"
                    >
                      {dict.admin.publishLanguage} {requiredMark}
                    </label>
                    <select
                      id="modal-project-locale"
                      name="locale"
                      required
                      className="input-base cursor-pointer w-full max-w-[12rem]"
                      defaultValue={locale}
                    >
                      {(
                        Object.entries(localeNames) as [
                          keyof typeof localeNames,
                          string,
                        ][]
                      ).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="modal-project-tags" className="label-base">
                      {dict.admin.tags} {requiredMark}
                    </label>
                    <input
                      id="modal-project-tags"
                      name="tags"
                      placeholder="a, b, c"
                      required
                      className="input-base"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="modal-project-image" className="label-base">
                    {dict.admin.image} {requiredMark}
                  </label>
                  <p className="text-xs text-text-muted-light dark:text-text-muted-dark mb-1.5">
                    {dict.admin.imageUrlHint}
                  </p>
                  <input
                    id="modal-project-image"
                    type="url"
                    name="image"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    required
                    placeholder="https://i.imgur.com/xxx.png"
                    className="input-base"
                    aria-label={dict.admin.image}
                  />
                  {imageUrl && (
                    <div className="mt-1.5 h-20 w-full max-w-[14rem] rounded-lg border border-black/10 dark:border-white/10 overflow-hidden bg-black/5 dark:bg-white/5 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageUrl}
                        alt=""
                        className="object-contain w-full h-full"
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label htmlFor="modal-project-link" className="label-base">
                    {dict.admin.link} {requiredMark}
                  </label>
                  <input
                    id="modal-project-link"
                    name="link"
                    type="url"
                    required
                    placeholder="https://..."
                    className="input-base"
                  />
                </div>
              </div>
              <div className="flex min-h-0 flex-col">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label
                    htmlFor="modal-project-content"
                    className="label-base mb-0"
                  >
                    {dict.admin.content} {requiredMark}
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".md"
                    className="hidden"
                    onChange={handleFileChange}
                  />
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
                  id="modal-project-content"
                  name="content"
                  required
                  placeholder="Paste or upload .md…"
                  className="input-base font-mono text-sm min-h-0 flex-1 resize-none"
                  defaultValue={contentFromFile}
                  style={{ minHeight: "10rem" }}
                />
              </div>
            </div>
          </div>

          <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-black/10 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/5">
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
              {pending ? dict.admin.saving : dict.admin.createProject}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
