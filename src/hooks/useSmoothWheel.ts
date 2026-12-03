"use client";

import { useEffect } from "react";

/**
 * Eases mouse-wheel scrolling so the scroll-linked motion glides.
 * Touch, trackpad momentum, tall screens and reduced motion keep native scrolling.
 */
export function useSmoothWheel() {
  useEffect(() => {
    const win = window;
    const html = document.documentElement;
    const reduce = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || win.innerHeight >= 1600 || ("ontouchstart" in win && navigator.maxTouchPoints > 0)) return;

    let target = win.scrollY;
    let cur = win.scrollY;
    let raf = 0;
    const max = () => Math.max(0, html.scrollHeight - win.innerHeight);

    const loop = () => {
      cur += (target - cur) * 0.11;
      if (Math.abs(target - cur) < 0.5) cur = target;
      win.scrollTo(0, cur);
      raf = cur !== target ? win.requestAnimationFrame(loop) : 0;
    };

    // Let panels that scroll on their own (drawer, search) keep their wheel.
    const scrollsInside = (n: EventTarget | null) => {
      let el = n as HTMLElement | null;
      while (el && el !== document.body && el.nodeType === 1) {
        const o = win.getComputedStyle(el).overflowY;
        if ((o === "auto" || o === "scroll") && el.scrollHeight > el.clientHeight + 1) return true;
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || scrollsInside(e.target)) return;
      e.preventDefault();
      if (!raf) cur = target = win.scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * win.innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + d));
      if (!raf) raf = win.requestAnimationFrame(loop);
    };

    const onScroll = () => {
      if (Math.abs(win.scrollY - cur) < 2) return;
      win.cancelAnimationFrame(raf);
      raf = 0;
      cur = target = win.scrollY;
    };

    win.addEventListener("wheel", onWheel, { passive: false });
    win.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      win.removeEventListener("wheel", onWheel);
      win.removeEventListener("scroll", onScroll);
      win.cancelAnimationFrame(raf);
    };
  }, []);
}
