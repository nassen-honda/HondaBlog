import { createClient } from "@/lib/supabase/server";
import { getPosts } from "@/lib/supabase/queries/posts";
import { PostCard } from "@/components/blog/PostCard";
import { SectionHeading } from "@/components/layout/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export async function BlogPreview({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const supabase = await createClient();
  const allPosts = await getPosts(supabase, locale);
  const posts = allPosts.slice(0, 6);

  return (
    <section
      className="py-16 md:py-20 px-4 md:px-6"
      aria-labelledby="blog-preview-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="blog-preview-heading"
          title={dict.home.sectionLatestPosts}
          linkLabel={dict.home.viewAll}
          href={`/${locale}/blog`}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {posts.map((post, i) => (
            <div key={post.slug} className="min-h-0 flex">
              <PostCard post={post} locale={locale} featured={i === 0} />
            </div>
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-text-muted-light dark:text-text-muted-dark text-center py-16 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5">
            {dict.home.noPosts}
          </p>
        )}
      </div>
    </section>
  );
}
