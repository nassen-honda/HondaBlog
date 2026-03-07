export default function LocaleLoading() {
  return (
    <div
      className="fixed left-0 right-0 top-0 z-[60] h-0.5 overflow-hidden"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading"
    >
      <div
        className="h-full w-1/3 bg-system-blue animate-loading-bar"
        style={{
          boxShadow: "0 0 10px 2px rgba(99, 102, 241, 0.4)",
        }}
        aria-hidden
      />
    </div>
  );
}
