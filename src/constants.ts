/** Paths that use the admin one-screen layout (no full-page scroll). */
export const ADMIN_ONE_SCREEN_PATHS = [
  "/admin",
  "/admin/posts",
  "/admin/projects",
] as const;

/** Auth pages: full viewport, no header/footer, one screen no scroll. */
export const AUTH_STANDALONE_PATHS = ["/login", "/register"] as const;

/** Modal overlay wrapper (centers content, padding). */
export const MODAL_OVERLAY_CLASS =
  "fixed inset-0 z-50 flex items-center justify-center p-4";

/** Modal backdrop (click to close). */
export const MODAL_BACKDROP_CLASS =
  "absolute inset-0 bg-black/50 dark:bg-black/60";

/** Admin modal content panel. */
export const MODAL_CONTENT_CLASS =
  "relative z-10 flex w-full max-w-5xl flex-col rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 shadow-xl h-[85dvh] max-h-[85dvh] overflow-hidden";
