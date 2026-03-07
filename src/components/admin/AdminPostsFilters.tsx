"use client";

import type { Dictionary } from "@/i18n/get-dictionary";
import { Search } from "lucide-react";
import { localeNames } from "@/i18n/config";

export function AdminPostsFilters({
  locale,
  dict,
  search,
  status,
  localeFilter = "all",
}: {
  locale: string;
  dict: Dictionary;
  search: string;
  status: string;
  localeFilter?: string;
}) {
  return (
    <form
      method="get"
      action={`/${locale}/admin/posts`}
      className="flex flex-wrap items-center gap-3"
    >
      <label htmlFor="admin-posts-search" className="sr-only">
        {dict.admin.search}
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted-light dark:text-text-muted-dark" aria-hidden />
        <input
          id="admin-posts-search"
          type="search"
          name="search"
          defaultValue={search}
          placeholder={dict.admin.search}
          className="w-48 rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 py-2 pl-9 pr-3 text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
        />
      </div>
      <label htmlFor="admin-posts-locale" className="sr-only">
        {dict.admin.publishLanguage}
      </label>
      <select
        id="admin-posts-locale"
        name="locale"
        defaultValue={localeFilter}
        className="select-arrow rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue cursor-pointer"
      >
        <option value="all">{dict.admin.all}</option>
        {(Object.entries(localeNames) as [keyof typeof localeNames, string][]).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <label htmlFor="admin-posts-status" className="sr-only">
        {dict.admin.filter}
      </label>
      <select
        id="admin-posts-status"
        name="status"
        defaultValue={status}
        className="select-arrow rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue cursor-pointer"
      >
        <option value="all">{dict.admin.all}</option>
        <option value="published">{dict.admin.statusPublished}</option>
        <option value="draft">{dict.admin.statusDraft}</option>
      </select>
      <button
        type="submit"
        className="rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/10 dark:hover:bg-white/15 transition-colors duration-200 cursor-pointer"
      >
        {dict.admin.filter}
      </button>
    </form>
  );
}
