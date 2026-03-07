"use client";

import { useState, useEffect, useCallback } from "react";
import { debounce } from "@/lib/debounce";

/**
 * Returns a state value that updates only after `wait` ms of no more setValue calls.
 * Use for controlled search input → debounced value for API/effect.
 */
export function useDebouncedValue<T>(value: T, wait: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  const setDebounced = useCallback(
    debounce((v: T) => setDebouncedValue(v), wait),
    [wait]
  );

  useEffect(() => {
    setDebounced(value);
    return () => setDebounced.cancel();
  }, [value, setDebounced]);

  return debouncedValue;
}
