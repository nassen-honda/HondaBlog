"use client";

import { useCallback, useRef, useEffect } from "react";
import { throttle } from "@/lib/throttle";

/**
 * Returns a throttled callback that runs at most once per `wait` ms.
 * Cancels on unmount. Use for scroll/resize handlers.
 */
export function useThrottledCallback<T extends (...args: any[]) => any>(
  fn: T,
  wait: number
): T {
  const fnRef = useRef(fn);
  const throttledRef = useRef<ReturnType<typeof throttle<T>> | null>(null);

  fnRef.current = fn;

  if (!throttledRef.current) {
    throttledRef.current = throttle(((...args: Parameters<T>) => {
      fnRef.current(...args);
    }) as T, wait);
  }

  useEffect(() => {
    return () => {
      throttledRef.current?.cancel();
    };
  }, []);

  return throttledRef.current as T;
}
