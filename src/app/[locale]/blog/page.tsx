import { createClient } from "@/lib/supabase/server";
import { getPosts } from "@/lib/supabase/queries/posts";
import { TagFilter } from "@/components/blog/TagFilter";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.blog.title,
    description: dict.blog.subtitle,
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const posts = await getPosts(supabase);

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="section-heading font-heading text-text-primary-light dark:text-text-primary-dark mb-2">
          <span className="section-heading-prefix" aria-hidden>⟩</span>
          {dict.blog.title}
        </h1>
        <p className="text-text-muted-light dark:text-text-muted-dark mb-12">
          {dict.blog.subtitle}
        </p>
        <TagFilter posts={posts} locale={locale as Locale} dict={dict} />
      </div>
    </main>
  );
}
