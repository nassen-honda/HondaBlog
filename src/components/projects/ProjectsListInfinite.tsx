"use client";

import { useState, useRef, useEffect } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const PAGE_SIZE = 12;

export function ProjectsListInfinite({
  initialProjects,
  initialHasMore,
  locale,
  dict,
}: {
  initialProjects: Project[];
  initialHasMore: boolean;
  locale: Locale;
  dict: Dictionary;
}) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(2);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore || loading) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setLoading(true);
        fetch(`/api/projects?locale=${locale}&page=${page}&pageSize=${PAGE_SIZE}`)
          .then((res) => res.json())
          .then((data: { items: Project[]; hasMore: boolean }) => {
            setProjects((prev) => [...prev, ...data.items]);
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
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
      {projects.length === 0 && (
        <p className="text-text-muted-light dark:text-text-muted-dark text-center py-12">
          {dict.home.noProjects}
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
    </>
  );
}
