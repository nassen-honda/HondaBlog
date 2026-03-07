"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PostMeta } from "@/lib/supabase/queries/posts";
import type { Locale } from "@/i18n/config";

export function PostCard({
  post,
  locale,
  featured = false,
}: {
  post: PostMeta;
  locale: Locale;
  featured?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/${locale}/blog/${post.slug}`}
        className="card-base group flex h-full flex-col p-5 md:p-6"
      >
        <time
          dateTime={post.date}
          className="text-xs font-mono text-text-muted-light dark:text-text-muted-dark shrink-0"
        >
          {post.date}
        </time>
        <h2
          className={`font-heading mt-2 shrink-0 font-semibold text-text-primary-light dark:text-text-primary-dark group-hover:text-system-blue transition-colors duration-200 line-clamp-2 min-h-[2.5rem] md:min-h-[3rem] ${
            featured ? "text-xl md:text-2xl" : "text-lg md:text-xl"
          }`}
        >
          {post.title}
        </h2>
        <p className="mt-2 text-sm text-text-muted-light dark:text-text-muted-dark line-clamp-2 min-h-[2.5rem]">
          {post.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 shrink-0">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-system-blue/10 text-system-blue border border-system-blue/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
