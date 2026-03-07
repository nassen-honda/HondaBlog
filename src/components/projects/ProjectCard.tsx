"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";

const placeholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240' viewBox='0 0 400 240' fill='none'%3E%3Crect width='400' height='240' fill='%231a1a1c'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23a1a1aa' font-size='14' font-family='sans-serif'%3EProject%3C/text%3E%3C/svg%3E";

export function ProjectCard({
  project,
  locale,
  featured = false,
  compact = false,
}: {
  project: Project;
  locale: Locale;
  featured?: boolean;
  compact?: boolean;
}) {
  const href = `/${locale}/projects/${project.slug}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group h-full w-full"
    >
      <Link
        href={href}
        className="card-base block h-full w-full overflow-hidden"
      >
        <div className={`relative w-full bg-surface-light overflow-hidden ${compact ? "aspect-[4/3]" : "aspect-video"}`}>
          <Image
            src={project.image ?? placeholder}
            alt=""
            fill
            className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-200"
            sizes={featured && !compact ? "100vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/90 to-transparent opacity-50" />
        </div>
        <div className={compact ? "p-4 space-y-1.5" : "p-5"}>
          <h3 className={`font-heading font-semibold text-text-primary-light dark:text-text-primary-dark group-hover:text-system-blue transition-colors duration-200 ${compact ? "text-base" : "text-lg"}`}>
            {project.title}
          </h3>
          <p className={`text-sm text-text-muted-light dark:text-text-muted-dark line-clamp-2 ${compact ? "" : "mt-1"}`}>
            {project.description}
          </p>
          <div className={`flex flex-wrap gap-1.5 ${compact ? "mt-2" : "mt-3"}`}>
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block px-2 py-0.5 rounded-md text-xs font-mono bg-system-blue/10 text-system-blue border border-system-blue/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
