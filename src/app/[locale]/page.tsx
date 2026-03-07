import { Hero } from "@/components/home/Hero";
import { BlogPreview } from "@/components/home/BlogPreview";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <>
      <Hero locale={locale as Locale} dict={dict} />
      <BlogPreview locale={locale as Locale} dict={dict} />
      <ProjectShowcase locale={locale as Locale} dict={dict} />
    </>
  );
}
