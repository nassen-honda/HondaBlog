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
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const BUTTON_THROTTLE_MS = 400;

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

function PowerOffIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 1024 1024"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M652 125.54l0 71.8c140 63.74 211.28 193.28 211.28 342.82 0 212.64-171.62 384.98-384.24 384.98-212.6 0-380.56-172.34-380.56-384.98 0-149.22 93.52-278.56 213.52-342.42l0-71.84c-180 68.46-278.14 228.16-278.14 414.24 0 248.52 199.42 449.94 447.92 449.94 248.48 0 447.5-201.42 447.5-449.94 0-186.38-97.28-346.32-277.28-414.6zM512 412c0 22.08-17.92 40-40 40l0 0c-22.08 0-40-17.92-40-40l0-340c0-22.08 17.92-40 40-40l0 0c22.08 0 40 17.92 40 40l0 340z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="28"
        style={{ paintOrder: "stroke fill" }}
      />
    </svg>
  );
}

function LoginIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 1024 1024"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M644.8 474.56c3.456-2.112 6.976-4.032 10.304-6.272 6.784-4.608 13.376-9.536 19.712-14.72s12.416-10.688 18.176-16.512c5.824-5.76 11.328-11.84 16.576-18.176 5.184-6.336 10.048-12.928 14.656-19.712s8.896-13.888 12.864-21.12c3.904-7.232 7.488-14.72 10.752-22.4s6.144-15.488 8.64-23.488c2.496-8 4.608-16.192 6.336-24.512s3.008-16.832 3.904-25.408C767.552 273.536 768 264.832 768 256s-0.448-17.536-1.344-26.176c-0.896-8.576-2.176-17.088-3.904-25.408s-3.84-16.512-6.336-24.512c-2.496-8-5.376-15.872-8.64-23.488s-6.848-15.104-10.752-22.4c-4.032-7.232-8.256-14.336-12.864-21.12s-9.472-13.376-14.656-19.712c-5.248-6.336-10.752-12.352-16.576-18.176-5.76-5.824-11.904-11.328-18.176-16.512s-12.864-10.176-19.712-14.72-13.888-8.896-21.12-12.864-14.72-7.488-22.4-10.752S596.096 14.016 588.096 11.52 571.968 6.912 563.584 5.184c-8.32-1.664-16.832-3.008-25.408-3.904C529.536 0.448 520.832 0 512 0S494.464 0.448 485.824 1.344C477.248 2.176 468.736 3.52 460.416 5.184c-8.32 1.728-16.512 3.84-24.512 6.336C427.904 14.016 420.032 16.896 412.352 20.096s-15.104 6.784-22.4 10.752S375.68 39.104 368.896 43.712s-13.376 9.536-19.712 14.72C342.848 63.68 336.768 69.184 331.008 75.008c-5.824 5.76-11.328 11.84-16.512 18.176-5.248 6.336-10.176 12.928-14.72 19.712S290.816 126.72 286.848 134.016s-7.488 14.72-10.752 22.4S270.016 171.904 267.52 179.904C265.024 187.904 262.912 196.032 261.184 204.416c-1.664 8.32-3.008 16.832-3.904 25.408C256.448 238.464 256 247.168 256 256s0.448 17.536 1.344 26.176c0.896 8.576 2.176 17.088 3.904 25.408 1.728 8.32 3.84 16.512 6.336 24.512 2.496 8 5.376 15.872 8.64 23.488s6.784 15.104 10.752 22.4 8.256 14.336 12.864 21.12 9.536 13.376 14.72 19.712c5.248 6.336 10.688 12.352 16.512 18.176 5.76 5.824 11.84 11.328 18.176 16.512 6.336 5.248 12.928 10.176 19.712 14.72 2.56 1.728 5.312 3.2 8 4.864C199.104 527.232 66.304 688.832 66.304 896l52.992 0c0-192 178.368-389.504 389.504-389.504S898.304 704 898.304 896l52.992 0C951.296 690.432 820.48 529.856 644.8 474.56zM363.904 378.048C360 373.312 356.288 368.384 352.832 363.264s-6.656-10.432-9.6-15.872S337.536 336.384 335.104 330.688 330.56 319.04 328.64 313.024c-1.856-6.016-3.456-12.16-4.736-18.432S321.664 282.048 321.024 275.584C320.32 269.184 320 262.656 320 256s0.32-13.184 1.024-19.584c0.64-6.464 1.6-12.8 2.88-19.008s2.88-12.352 4.736-18.432c1.856-6.016 4.032-11.904 6.464-17.6s5.12-11.328 8.064-16.768 6.144-10.752 9.6-15.872 7.168-10.048 11.072-14.784S371.968 124.672 376.32 120.32s8.896-8.512 13.632-12.416 9.664-7.616 14.784-11.072 10.432-6.656 15.872-9.6 11.072-5.632 16.768-8.064 11.648-4.608 17.6-6.464c6.016-1.856 12.16-3.456 18.432-4.736s12.544-2.24 19.008-2.88C498.816 64.32 505.344 64 512 64s13.184 0.32 19.648 1.024c6.464 0.64 12.8 1.6 19.008 2.88 6.208 1.28 12.352 2.88 18.368 4.736 6.016 1.856 11.904 4.032 17.664 6.464 5.696 2.432 11.328 5.12 16.768 8.064s10.688 6.144 15.808 9.6 10.048 7.168 14.784 11.072 9.344 8.064 13.632 12.416 8.512 8.896 12.416 13.632c3.904 4.736 7.616 9.664 11.072 14.784s6.656 10.432 9.6 15.872 5.632 11.072 8.064 16.768 4.608 11.648 6.528 17.6c1.856 6.016 3.456 12.16 4.736 18.432 1.28 6.272 2.24 12.544 2.88 19.008C703.616 242.816 704 249.344 704 256s-0.384 13.184-1.024 19.584c-0.64 6.464-1.6 12.8-2.88 19.008-1.344 6.272-2.88 12.352-4.736 18.432-1.856 6.016-4.032 11.904-6.528 17.6s-5.12 11.328-8.064 16.768-6.208 10.752-9.6 15.872-7.168 10.048-11.072 14.784c-3.968 4.736-8.128 9.28-12.416 13.632S638.784 400.192 634.048 404.096 624.384 411.712 619.264 415.168s-10.368 6.656-15.808 9.6S592.384 430.464 586.688 432.896c-5.76 2.432-11.648 4.608-17.664 6.464-6.016 1.856-12.16 3.456-18.368 4.736-6.272 1.28-12.608 2.24-19.008 2.88C525.184 447.68 518.656 448 512 448S498.816 447.68 492.416 446.976c-6.464-0.64-12.8-1.6-19.008-2.88S460.992 441.216 454.976 439.36C448.96 437.44 443.072 435.328 437.312 432.896s-11.328-5.12-16.768-8.064-10.752-6.144-15.872-9.6S394.688 408 389.952 404.096 380.672 396.032 376.32 391.68 367.808 382.784 363.904 378.048z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="28"
        style={{ paintOrder: "stroke fill" }}
      />
    </svg>
  );
}

function HondaMinimalLogo({ className }: { className?: string }) {
  return (
    <svg
      width="444"
      height="145"
      viewBox="0 0 444 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      <g clipPath="url(#clip0_honda_nav)">
        <path
          d="M7.6907 116V28.7273H26.1424V64.7358H63.5998V28.7273H82.0089V116H63.5998V79.9489H26.1424V116H7.6907ZM177.421 72.3636C177.421 81.8807 175.617 89.9773 172.009 96.6534C168.429 103.33 163.543 108.429 157.35 111.952C151.185 115.446 144.253 117.193 136.554 117.193C128.799 117.193 121.838 115.432 115.674 111.909C109.509 108.386 104.637 103.287 101.057 96.6108C97.4776 89.9347 95.6879 81.8523 95.6879 72.3636C95.6879 62.8466 97.4776 54.75 101.057 48.0739C104.637 41.3977 109.509 36.3125 115.674 32.8182C121.838 29.2955 128.799 27.5341 136.554 27.5341C144.253 27.5341 151.185 29.2955 157.35 32.8182C163.543 36.3125 168.429 41.3977 172.009 48.0739C175.617 54.75 177.421 62.8466 177.421 72.3636ZM158.713 72.3636C158.713 66.1989 157.79 61 155.944 56.767C154.125 52.5341 151.554 49.3239 148.23 47.1364C144.907 44.9489 141.015 43.8551 136.554 43.8551C132.094 43.8551 128.202 44.9489 124.878 47.1364C121.554 49.3239 118.969 52.5341 117.123 56.767C115.304 61 114.395 66.1989 114.395 72.3636C114.395 78.5284 115.304 83.7273 117.123 87.9602C118.969 92.1932 121.554 95.4034 124.878 97.5909C128.202 99.7784 132.094 100.872 136.554 100.872C141.015 100.872 144.907 99.7784 148.23 97.5909C151.554 95.4034 154.125 92.1932 155.944 87.9602C157.79 83.7273 158.713 78.5284 158.713 72.3636ZM264.086 28.7273V116H248.149L210.18 61.071H209.541V116H191.089V28.7273H207.282L244.953 83.6136H245.72V28.7273H264.086ZM310.269 116H279.331V28.7273H310.525C319.303 28.7273 326.86 30.4744 333.195 33.9688C339.53 37.4347 344.402 42.4205 347.811 48.9261C351.249 55.4318 352.968 63.2159 352.968 72.2784C352.968 81.3693 351.249 89.1818 347.811 95.7159C344.402 102.25 339.502 107.264 333.11 110.759C326.746 114.253 319.132 116 310.269 116ZM297.783 100.19H309.502C314.956 100.19 319.544 99.2244 323.266 97.2926C327.016 95.3324 329.828 92.3068 331.703 88.2159C333.607 84.0966 334.559 78.7841 334.559 72.2784C334.559 65.8295 333.607 60.5597 331.703 56.4688C329.828 52.3778 327.03 49.3665 323.309 47.4347C319.587 45.5028 314.999 44.5369 309.544 44.5369H297.783V100.19ZM376.757 116H356.984L387.112 28.7273H410.89L440.976 116H421.203L399.342 48.6705H398.66L376.757 116ZM375.521 81.696H422.226V96.0994H375.521V81.696Z"
          fill="currentColor"
        />
        <path
          d="M377 135H67C64.2386 135 62 137.239 62 140C62 142.761 64.2386 145 67 145H377C379.761 145 382 142.761 382 140C382 137.239 379.761 135 377 135Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_honda_nav">
          <rect width="444" height="145" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

const LOCALE_COOKIE = "NEXT_LOCALE";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function LogoutIconButton({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const router = useRouter();
  const messageBox = useMessageBox();
  const handleLogout = useThrottledCallback(async () => {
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
  }, BUTTON_THROTTLE_MS);

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="p-2 rounded-full text-red-500 dark:text-red-400 hover:bg-red-500/10 dark:hover:bg-red-500/10 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface w-8 h-8 flex items-center justify-center"
      aria-label={dict.nav.logout}
    >
      <PowerOffIcon />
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

  const handleSwitchLocale = useThrottledCallback(() => {
    document.cookie = `${LOCALE_COOKIE}=${otherLocale}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    router.push(switchLocaleHref);
  }, BUTTON_THROTTLE_MS);

  const handleThemeToggle = useThrottledCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, BUTTON_THROTTLE_MS);

  return (
    <header className="sticky top-6 z-50 flex flex-wrap items-center justify-center gap-3 px-4">
      <nav
        className="glass w-full max-w-2xl rounded-full px-5 py-2.5 shadow-float-ball transition-colors duration-200 border border-white/[0.08] dark:border-white/[0.08]"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-full transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="HondaBlog"
          >
            <span className="flex h-8 min-w-[98px] items-center shrink-0 text-system-blue">
              <HondaMinimalLogo className="h-full w-full" />
            </span>
          </Link>

          {/* Desktop nav - 仅主导航 + 语言 + 主题 */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  pathname === href || (href !== `/${locale}` && pathname.startsWith(href))
                    ? "text-system-blue bg-system-blue/10"
                    : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
            {user && role === "admin" && (
              <Link
                href={`/${locale}/admin`}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  pathname.includes("/admin") ? "text-system-blue bg-system-blue/10" : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5"
                }`}
              >
                {dict.nav.admin}
              </Link>
            )}
            <span className="w-px h-4 bg-gray-300 dark:bg-white/10 mx-1" aria-hidden />
            <button
              type="button"
              onClick={handleSwitchLocale}
              className="text-sm font-medium text-text-muted-light dark:text-text-muted-dark hover:text-system-blue transition-colors duration-200 cursor-pointer rounded-full px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
            >
              {localeNames[otherLocale]}
            </button>
            <button
              type="button"
              onClick={handleThemeToggle}
              disabled={!mounted}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue w-8 h-8 flex items-center justify-center"
              aria-label={mounted ? (isDark ? dict.nav.themeToLight : dict.nav.themeToDark) : dict.nav.themeToggle}
            >
              {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <span className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile: 语言、主题、菜单 */}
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
              onClick={handleThemeToggle}
              disabled={!mounted}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue w-8 h-8 flex items-center justify-center"
              aria-label={mounted ? (isDark ? dict.nav.themeToLight : dict.nav.themeToDark) : dict.nav.themeToggle}
            >
              {mounted ? (isDark ? <SunIcon /> : <MoonIcon />) : <span className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue"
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
          </div>
        )}
      </nav>

      {/* 第二个 nav：登录 / 登出（红色关机图标） */}
      <nav
        className="glass rounded-full px-3 py-2 shadow-float-ball transition-colors duration-200 border border-white/[0.08] dark:border-white/[0.08] flex items-center"
        aria-label="Account"
      >
        {user ? (
          <LogoutIconButton locale={locale} dict={dict} />
        ) : (
          <Link
            href={`/${locale}/login`}
            className="p-2 rounded-full text-text-muted-light dark:text-text-muted-dark hover:text-system-blue hover:bg-white/5 dark:hover:bg-white/5 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-transparent w-8 h-8 flex items-center justify-center"
            aria-label={dict.nav.login}
          >
            <LoginIcon />
          </Link>
        )}
      </nav>
    </header>
  );
}
