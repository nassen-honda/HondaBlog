"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import type { Locale } from "@/i18n/config";
import { locales, localeNames } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { UserRole } from "@/lib/supabase/auth";
import { useMessageBox } from "@/components/ui/MessageBox";

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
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
      width="20"
      height="20"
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

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

const LOCALE_COOKIE = "NEXT_LOCALE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function LogoutButton({
  locale,
  label,
  dict,
}: {
  locale: Locale;
  label: string;
  dict: Dictionary;
}) {
  const router = useRouter();
  const messageBox = useMessageBox();
  async function handleLogout() {
    const ok = await messageBox.confirm({
      message: dict.nav.confirmLogout,
      confirmLabel: dict.common.confirm,
      cancelLabel: dict.common.cancel,
    });
    if (!ok) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push(`/${locale}`);
    router.refresh();
  }
  return (
    <button
      type="button"
      onClick={handleLogout}
      className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-system-blue"
    >
      {label}
    </button>
  );
}

export function Navbar({
  locale,
  dict,
  user,
  role,
}: {
  locale: Locale;
  dict: Dictionary;
  user: User | null;
  role: UserRole | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";

  const navLinks = [
    { href: `/${locale}` as string, label: dict.nav.home },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/blog`, label: dict.nav.blog },
  ];

  const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
  const otherLocale = locales.find((l) => l !== locale)!;
  const switchLocaleHref = `/${otherLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;

  const handleSwitchLocale = () => {
    document.cookie = `${LOCALE_COOKIE}=${otherLocale}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    router.push(switchLocaleHref);
  };

  return (
    <header className="sticky top-6 z-50 flex justify-center px-4">
      <nav
        className="glass w-full max-w-2xl rounded-full px-5 py-2.5 shadow-float-ball transition-colors duration-200 border border-white/[0.08] dark:border-white/[0.08]"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 shrink-0 focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 focus:ring-offset-transparent rounded-full transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="HondaBlog"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-system-blue/20 text-system-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark tracking-tight">
              HondaBlog
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 focus:ring-offset-transparent ${
                  pathname === href || (href !== `/${locale}` && pathname.startsWith(href))
                    ? "text-system-blue bg-system-blue/10"
                    : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
            {user ? (
              <>
                {role === "admin" && (
                  <Link
                    href={`/${locale}/admin`}
                    className={`text-sm font-medium transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 focus:ring-offset-transparent ${
                      pathname.includes("/admin") ? "text-system-blue bg-system-blue/10" : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5"
                    }`}
                  >
                    {dict.nav.admin}
                  </Link>
                )}
                <LogoutButton locale={locale} label={dict.nav.logout} dict={dict} />
              </>
            ) : (
              <>
                <Link
                  href={`/${locale}/login`}
                  className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-system-blue"
                >
                  {dict.nav.login}
                </Link>
                <Link
                  href={`/${locale}/register`}
                  className="text-sm font-medium text-system-blue bg-system-blue/15 hover:bg-system-blue/25 transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-system-blue"
                >
                  {dict.nav.register}
                </Link>
              </>
            )}
            <span className="w-px h-4 bg-gray-300 dark:bg-white/10 mx-1" aria-hidden />
            <button
              type="button"
              onClick={handleSwitchLocale}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-system-blue"
            >
              {localeNames[otherLocale]}
            </button>
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              disabled={!mounted}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue w-8 h-8 flex items-center justify-center"
              aria-label={mounted ? (isDark ? dict.nav.themeToLight : dict.nav.themeToDark) : dict.nav.themeToggle}
            >
              {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <span className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={handleSwitchLocale}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark px-2 py-1.5 rounded-full cursor-pointer hover:text-system-blue"
            >
              {localeNames[otherLocale]}
            </button>
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              disabled={!mounted}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue w-8 h-8 flex items-center justify-center"
              aria-label={mounted ? (isDark ? dict.nav.themeToLight : dict.nav.themeToDark) : dict.nav.themeToggle}
            >
              {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <span className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue"
              aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  pathname === href || (href !== `/${locale}` && pathname.startsWith(href))
                    ? "text-system-blue bg-system-blue/10"
                    : "text-text-muted-light dark:text-text-muted-dark hover:bg-white/5 dark:hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
            {user && role === "admin" && (
              <Link
                href={`/${locale}/admin`}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:bg-white/5 dark:hover:bg-white/5"
              >
                {dict.nav.admin}
              </Link>
            )}
            {user ? (
              <span className="px-4 py-2.5">
                <LogoutButton locale={locale} label={dict.nav.logout} dict={dict} />
              </span>
            ) : (
              <>
                <Link href={`/${locale}/login`} onClick={() => setMobileOpen(false)} className="px-4 py-2.5 rounded-full text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:bg-white/5 dark:hover:bg-white/5">
                  {dict.nav.login}
                </Link>
                <Link href={`/${locale}/register`} onClick={() => setMobileOpen(false)} className="px-4 py-2.5 rounded-full text-sm font-medium text-system-blue hover:bg-system-blue/10">
                  {dict.nav.register}
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
