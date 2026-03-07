import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer
      className="border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-surface-muted/50"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <nav
            className="flex flex-wrap gap-x-6 gap-y-2"
            aria-label="Footer navigation"
          >
            <Link
              href={`/${locale}/blog`}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer"
            >
              {dict.footer.blog}
            </Link>
            <Link
              href={`/${locale}/projects`}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer"
            >
              {dict.footer.projects}
            </Link>
            <Link
              href={`/${locale}/admin`}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer"
            >
              {dict.footer.admin}
            </Link>
            <Link
              href={`/${locale}/login`}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer"
            >
              {dict.footer.login}
            </Link>
            <Link
              href={`/${locale}/register`}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer"
            >
              {dict.footer.signup}
            </Link>
          </nav>
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
            {dict.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
