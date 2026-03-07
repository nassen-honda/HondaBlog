"use client";

import { useState, useEffect } from "react";
import { useThrottledCallback } from "@/hooks/useThrottledCallback";

const SCROLL_THRESHOLD = 400;
const SCROLL_THROTTLE_MS = 100;

function ChevronUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  const handleScroll = useThrottledCallback(() => {
    setVisible(typeof window !== "undefined" && window.scrollY > SCROLL_THRESHOLD);
  }, SCROLL_THROTTLE_MS);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToTop = () => {
    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-white/10 bg-white/90 dark:bg-white/10 shadow-lg backdrop-blur-sm text-text-primary-light dark:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-white/20 hover:border-gray-300 dark:hover:border-white/20 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-system-blue focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      aria-label={label}
    >
      <ChevronUpIcon />
    </button>
  );
}
