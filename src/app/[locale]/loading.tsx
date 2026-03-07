export default function LocaleLoading() {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 dark:bg-black/40"
      aria-live="polite"
      aria-busy="true"
    >
      <div
        className="h-10 w-10 rounded-full border-2 border-system-blue border-t-transparent animate-spin"
        aria-hidden
      />
    </div>
  );
}
