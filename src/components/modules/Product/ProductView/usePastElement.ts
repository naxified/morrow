"use client";

import { useCallback, useRef, useState } from "react";

/** True once the element has scrolled up and out of view, used to show the sticky buy bar. */
export function usePastElement<T extends HTMLElement>() {
  const [past, setPast] = useState(false);
  const io = useRef<IntersectionObserver | null>(null);

  const ref = useCallback((el: T | null) => {
    io.current?.disconnect();
    if (!el) return;
    io.current = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.current.observe(el);
  }, []);

  return { ref, past };
}
