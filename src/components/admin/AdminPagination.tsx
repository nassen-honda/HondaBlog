"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

const DEFAULT_PAGE_SIZE = 10;

export function AdminPagination({
  locale,
  dict,
  basePath,
  searchParams,
  currentPage,
  totalItems,
  pageSize = DEFAULT_PAGE_SIZE,
}: {
  locale: string;
  dict: Dictionary;
  basePath: string;
  searchParams: Record<string, string>;
  currentPage: number;
  totalItems: number;
  pageSize?: number;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.max(1, Math.min(currentPage, totalPages));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  function href(nextPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(nextPage));
    return `${basePath}?${params.toString()}`;
  }

  if (totalItems === 0) return null;

  return (
    <nav
      className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-black/10 dark:border-white/10 pt-4 pb-2"
      aria-label={dict.admin.pageInfo.replace("{current}", String(page)).replace("{total}", String(totalPages))}
    >
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
        {dict.admin.pageInfo
          .replace("{current}", String(page))
          .replace("{total}", String(totalPages))}
      </p>
      <div className="flex items-center gap-2">
        {hasPrev ? (
          <Link
            href={href(page - 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 px-3 py-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            aria-label={dict.admin.prevPage}
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
            {dict.admin.prevPage}
          </Link>
        ) : (
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/5 dark:border-white/5 px-3 py-2 text-sm text-text-muted-light dark:text-text-muted-dark cursor-not-allowed"
            aria-disabled="true"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
            {dict.admin.prevPage}
          </span>
        )}
        {hasNext ? (
          <Link
            href={href(page + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/20 bg-white dark:bg-white/5 px-3 py-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            aria-label={dict.admin.nextPage}
          >
            {dict.admin.nextPage}
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        ) : (
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/5 dark:border-white/5 px-3 py-2 text-sm text-text-muted-light dark:text-text-muted-dark cursor-not-allowed"
            aria-disabled="true"
          >
            {dict.admin.nextPage}
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
          </span>
        )}
      </div>
    </nav>
  );
}
