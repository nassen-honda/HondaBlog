"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      className="relative min-h-[85vh] flex flex-col items-center justify-center px-4"
      aria-label={dict.home.heroTitle}
    >
      {/* No local background: global fixed background shows through */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.h1
          className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="text-system-blue">{dict.home.heroGreeting}</span>{" "}
          {dict.home.heroTitle}
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl text-text-muted-light dark:text-text-muted-dark mb-8 font-mono"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        >
          {dict.home.heroSubtitle}
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-gradient-cta text-white hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface transition-all duration-200 cursor-pointer shadow-lg shadow-system-blue/20"
          >
            {dict.home.viewProjects}
          </Link>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium glass border border-black/8 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface text-text-primary-light dark:text-text-primary-dark"
          >
            {dict.home.readBlog}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
