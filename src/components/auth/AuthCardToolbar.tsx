"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { locales, localeNames } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const LOCALE_COOKIE = "NEXT_LOCALE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year
const BUTTON_THROTTLE_MS = 400;

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function AuthCardToolbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";
  const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
  const otherLocale = locales.find((l) => l !== locale)!;
  const redirect = searchParams.get("redirect");
  const query = redirect ? `?redirect=${encodeURIComponent(redirect)}` : "";
  const switchLocaleHref = `/${otherLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}${query}`;

  const handleSwitchLocale = useThrottledCallback(() => {
    document.cookie = `${LOCALE_COOKIE}=${otherLocale}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    router.push(switchLocaleHref);
  }, BUTTON_THROTTLE_MS);

  const handleThemeToggle = useThrottledCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, BUTTON_THROTTLE_MS);

  return (
    <div className="flex items-center gap-1 shrink-0">
      <button
        type="button"
        onClick={handleSwitchLocale}
        className="text-xs font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer rounded-lg px-2.5 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface"
        aria-label={locale === "zh" ? "Switch to English" : "切换到中文"}
      >
        {localeNames[otherLocale]}
      </button>
      <span className="w-px h-4 bg-gray-300 dark:bg-white/10 mx-0.5" aria-hidden />
      <button
        type="button"
        onClick={handleThemeToggle}
        disabled={!mounted}
        className="p-1.5 rounded-lg text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface disabled:opacity-50 flex items-center justify-center"
        aria-label={mounted ? (isDark ? dict.nav.themeToLight : dict.nav.themeToDark) : dict.nav.themeToggle}
      >
        {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <MoonIcon />}
      </button>
    </div>
  );
}
