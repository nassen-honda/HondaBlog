"use client";

import { usePathname } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { UserRole } from "@/lib/supabase/auth";
import { ADMIN_ONE_SCREEN_PATHS } from "@/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function isAdminOneScreenPath(pathname: string, locale: string): boolean {
  const base = `/${locale}`;
  return ADMIN_ONE_SCREEN_PATHS.some(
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

  if (oneScreen) {
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        <header className="shrink-0">
          <Navbar locale={locale} dict={dict} user={user} role={role} />
        </header>
        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
        <footer className="shrink-0">
          <Footer locale={locale} dict={dict} />
        </footer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="shrink-0">
        <Navbar locale={locale} dict={dict} user={user} role={role} />
      </header>
      <main className="min-h-0 flex-1">
        {children}
      </main>
      <footer className="shrink-0">
        <Footer locale={locale} dict={dict} />
      </footer>
    </div>
  );
}
