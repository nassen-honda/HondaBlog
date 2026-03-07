"use client";

import { usePathname } from "next/navigation";
import { ADMIN_ONE_SCREEN_PATHS } from "@/constants";

function isAdminOneScreenPath(pathname: string, locale: string): boolean {
  const base = `/${locale}`;
  return ADMIN_ONE_SCREEN_PATHS.some(
    (p) => pathname === `${base}${p}` || pathname === `${base}${p}/`
  );
}

export function AdminLayoutShell({
  locale,
  children,
}: {
  locale: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const oneScreen = isAdminOneScreenPath(pathname ?? "", locale);

  return (
    <main
      className={
        oneScreen
          ? "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden py-4 px-4 md:px-6"
          : "flex-1 overflow-auto py-4 px-4 md:px-6"
      }
    >
      <div
        className={
          oneScreen
            ? "mx-auto flex min-h-0 min-w-0 flex-1 flex-col max-w-4xl"
            : "mx-auto max-w-4xl"
        }
      >
        {children}
      </div>
    </main>
  );
}
