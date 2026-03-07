"use client";

import { usePathname } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { UserRole } from "@/lib/supabase/auth";
import { ADMIN_ONE_SCREEN_PATHS, AUTH_STANDALONE_PATHS } from "@/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function isAdminOneScreenPath(pathname: string, locale: string): boolean {
  const base = `/${locale}`;
  return ADMIN_ONE_SCREEN_PATHS.some(
    (p) => pathname === `${base}${p}` || pathname === `${base}${p}/`
  );
}

function isAuthStandalonePath(pathname: string, locale: string): boolean {
  const base = `/${locale}`;
  return AUTH_STANDALONE_PATHS.some(
    (p) => pathname === `${base}${p}` || pathname === `${base}${p}/`
  );
}

export function LayoutShell({
  locale,
  dict,
  user,
  role,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  user: User | null;
  role: UserRole | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const oneScreen = isAdminOneScreenPath(pathname ?? "", locale);
  const authStandalone = isAuthStandalonePath(pathname ?? "", locale);

  if (authStandalone) {
    return (
      <div className="h-dvh w-full overflow-hidden flex items-center justify-center bg-surface-light dark:bg-surface">
        {children}
      </div>
    );
  }

  if (oneScreen) {
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        <header className="shrink-0 mt-4">
          <Navbar locale={locale} dict={dict} user={user} role={role} />
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {children}
        </div>
        <footer className="shrink-0">
          <Footer locale={locale} dict={dict} />
        </footer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 shrink-0 mt-4">
        <Navbar locale={locale} dict={dict} user={user} role={role} />
      </header>
      <main className="min-h-0 flex-1 pt-24">
        {children}
      </main>
      <footer className="shrink-0">
        <Footer locale={locale} dict={dict} />
      </footer>
    </div>
  );
}
