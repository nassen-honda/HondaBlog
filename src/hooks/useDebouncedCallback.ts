"use client";

import { useCallback, useRef, useEffect } from "react";
import { debounce } from "@/lib/debounce";

/**
 * Returns a debounced callback that runs after `wait` ms of no more calls.
 * Cancels on unmount. Use for search input, resize end, etc.
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  fn: T,
  wait: number
): T {
  const fnRef = useRef(fn);
  const debouncedRef = useRef<ReturnType<typeof debounce<T>> | null>(null);

  fnRef.current = fn;

  if (!debouncedRef.current) {
    debouncedRef.current = debounce(((...args: Parameters<T>) => {
      fnRef.current(...args);
    }) as T, wait);
  }

  useEffect(() => {
    return () => {
      debouncedRef.current?.cancel();
    };
  }, []);

  return debouncedRef.current as T;
}
