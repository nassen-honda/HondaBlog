import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type SectionHeadingProps = {
  title: string;
  linkLabel?: string;
  href?: string;
  id?: string;
};

export function SectionHeading({
  title,
  linkLabel,
  href,
  id,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 md:mb-10">
      <h2
        id={id}
        className="section-heading font-heading text-text-primary-light dark:text-text-primary-dark"
      >
        <span className="section-heading-prefix" aria-hidden>
          ⟩
        </span>
        {title}
      </h2>
      {linkLabel && href && (
        <Link
          href={href}
          className="text-sm font-medium text-system-blue hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 dark:focus:ring-offset-surface rounded shrink-0 transition-opacity hover:opacity-80"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
