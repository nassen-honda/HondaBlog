import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getPostBySlug } from "@/lib/supabase/queries/posts";
import { getComments } from "@/lib/supabase/queries/comments";
import { getCurrentUser, getCurrentUserRole } from "@/lib/supabase/auth";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { CommentList } from "@/components/comments/CommentList";
import { CommentForm } from "@/components/comments/CommentForm";
import { createComment, deleteComment } from "@/app/actions/comments";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const supabase = await createClient();
  const post = await getPostBySlug(supabase, slug, locale);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const dict = getDictionary(locale as Locale);
  const supabase = await createClient();
  const post = await getPostBySlug(supabase, slug, locale);
  if (!post) notFound();

  const [contentResult, comments, user, role] = await Promise.all([
    compileMDX({
      source: post.content,
      options: { parseFrontmatter: false },
    }),
    getComments(supabase, "post", post.id),
    getCurrentUser(),
    getCurrentUserRole(),
  ]);
  const { content } = contentResult;

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 md:px-6">
      <article className="mx-auto max-w-3xl">
        <header className="mb-8">
          <time
            dateTime={post.date}
            className="text-sm font-mono text-text-muted-light dark:text-text-muted-dark"
          >
            {post.date}
          </time>
          <h1 className="font-heading mt-2 text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
            {post.title}
          </h1>
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-system-blue/10 text-system-blue border border-system-blue/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>
        <div className="prose-content">
          {content}
        </div>
        <section className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
          <h2 className="font-heading text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-4">
            {dict.comments.comments}
          </h2>
          <CommentForm
            user={user}
            entityType="post"
            entityId={post.id}
            locale={locale}
            dict={dict}
            createComment={createComment}
          />
          <div className="mt-6">
            <CommentList
              comments={comments}
              currentUserId={user?.id ?? null}
              isAdmin={role === "admin"}
              locale={locale}
              dict={dict}
              deleteComment={deleteComment}
            />
          </div>
        </section>
      </article>
    </main>
  );
}
