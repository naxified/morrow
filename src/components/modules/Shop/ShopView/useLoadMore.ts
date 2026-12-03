"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PAGE = 9;
const STEP = 6;

/** Show the first nine products, then six more each time the loader scrolls into view. */
export function useLoadMore(resetKey: string) {
  const [shown, setShown] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const [lastKey, setLastKey] = useState(resetKey);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // New filters or collection start from the first page again.
  if (lastKey !== resetKey) {
    setLastKey(resetKey);
    setShown(PAGE);
  }

  const busy = useRef(false);
  const loadMore = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    timer.current = setTimeout(() => {
      busy.current = false;
      setShown((n) => n + STEP);
      setLoading(false);
    }, 700);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const observer = useRef<IntersectionObserver | null>(null);
  const sentinel = useCallback(
    (el: HTMLElement | null) => {
      observer.current?.disconnect();
      if (!el) return;
      observer.current = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && loadMore(), { rootMargin: "120px" });
      observer.current.observe(el);
    },
    [loadMore],
  );

  return { shown, loading, loadMore, sentinel };
}
