"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during the server render and the first client paint, true once the browser cart can be read. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
