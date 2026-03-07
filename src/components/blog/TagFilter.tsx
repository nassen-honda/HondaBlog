"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import type { PostMeta } from "@/lib/supabase/queries/posts";
import { PostCard } from "./PostCard";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const PAGE_SIZE = 12;

export function TagFilter({
  initialPosts,
  initialHasMore,
  locale,
  dict,
}: {
  initialPosts: PostMeta[];
  initialHasMore: boolean;
  locale: Locale;
  dict: Dictionary;
}) {
  const [posts, setPosts] = useState<PostMeta[]>(initialPosts);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(2);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  useEffect(() => {
    if (!hasMore || loading) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setLoading(true);
        fetch(`/api/posts?locale=${locale}&page=${page}&pageSize=${PAGE_SIZE}`)
          .then((res) => res.json())
          .then((data: { items: PostMeta[]; hasMore: boolean }) => {
            setPosts((prev) => [...prev, ...data.items]);
            setHasMore(data.hasMore);
            setPage((p) => p + 1);
          })
          .finally(() => setLoading(false));
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, locale, page]);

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
      {hasMore && (
        <div ref={sentinelRef} className="flex justify-center py-8" aria-hidden>
          {loading && (
            <span className="text-sm text-text-muted-light dark:text-text-muted-dark">
              {dict.common.loading}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
