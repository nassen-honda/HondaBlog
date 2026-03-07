"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

type GlobalLoadingContextValue = {
  show: () => void;
  hide: () => void;
};

const GlobalLoadingContext = createContext<GlobalLoadingContextValue | null>(
  null
);

function FullScreenLoading() {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 dark:bg-black/40"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div
        className="h-10 w-10 rounded-full border-2 border-system-blue border-t-transparent animate-spin"
        aria-hidden
      />
    </div>
  );
}

export function GlobalLoadingProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const show = useCallback(() => setIsLoading(true), []);
  const hide = useCallback(() => setIsLoading(false), []);

  return (
    <GlobalLoadingContext.Provider value={{ show, hide }}>
      {children}
      {isLoading && <FullScreenLoading />}
    </GlobalLoadingContext.Provider>
  );
}

export function useGlobalLoading(): GlobalLoadingContextValue {
  const ctx = useContext(GlobalLoadingContext);
  if (!ctx) {
    return {
      show: () => {},
      hide: () => {},
    };
  }
  return ctx;
}
