"use client";

import { useSyncExternalStore } from "react";

let now = 0;
const tick = () => Math.floor(Date.now() / 60000) * 60000;

function subscribe(cb: () => void) {
  const t = setInterval(() => {
    now = tick();
    cb();
  }, 30000);
  return () => clearInterval(t);
}

/**
 * The current time to the minute, updated every 30 seconds.
 * Returns 0 while the server renders so the page hydrates without a clock mismatch.
 */
export function useNow(): number {
  return useSyncExternalStore(
    subscribe,
    () => (now ||= tick()),
    () => 0,
  );
}
