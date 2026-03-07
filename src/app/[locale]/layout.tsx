import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCurrentUser, getCurrentUserRole } from "@/lib/supabase/auth";
import { LayoutShell } from "@/components/layout/LayoutShell";
import { BackToTop } from "@/components/layout/BackToTop";
import { SetHtmlLang } from "@/components/layout/SetHtmlLang";

export const metadata: Metadata = {
  title: {
    default: "HondaBlog | 个人作品集与博客",
    template: "%s | HondaBlog",
  },
  description:
    "科技风个人作品集与博客 — 项目展示、技术文章与思考。",
  openGraph: {
    title: "HondaBlog | 个人作品集与博客",
    description: "科技风个人作品集与博客 — 项目展示、技术文章与思考。",
    type: "website",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  const dict = getDictionary(locale as Locale);
  const user = await getCurrentUser();
  const role = await getCurrentUserRole();

  return (
    <>
      <SetHtmlLang locale={locale as Locale} />
      <LayoutShell
        locale={locale as Locale}
        dict={dict}
        user={user}
        role={role}
      >
        {children}
      </LayoutShell>
      <BackToTop label={dict.common.backToTop} />
    </>
  );
}
