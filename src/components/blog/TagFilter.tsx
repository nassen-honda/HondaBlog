"use client";

import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/supabase/queries/posts";
import { PostCard } from "./PostCard";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function TagFilter({
  posts,
  locale,
  dict,
}: {
  posts: PostMeta[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="space-y-6">
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 dark:focus:ring-offset-surface ${
              selectedTag === null
                ? "bg-system-blue/15 text-system-blue border border-system-blue/30"
                : "bg-black/5 dark:bg-white/10 text-text-muted-light dark:text-text-muted-dark border border-transparent hover:bg-black/10 dark:hover:bg-white/15"
            }`}
          >
            {dict.blog.all}
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 dark:focus:ring-offset-surface ${
                selectedTag === tag
                  ? "bg-system-blue/15 text-system-blue border border-system-blue/30"
                  : "bg-black/5 dark:bg-white/10 text-text-muted-light dark:text-text-muted-dark border border-transparent hover:bg-black/10 dark:hover:bg-white/15"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-text-muted-light dark:text-text-muted-dark text-center py-8">
          {dict.blog.noPostsInCategory}
        </p>
      )}
    </div>
  );
}
