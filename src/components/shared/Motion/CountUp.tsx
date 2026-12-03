"use client";

import { useEffect, useRef } from "react";

type Props = { to: number; decimals?: number; prefix?: string; suffix?: string };

const format = (n: number, decimals: number) => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * A number that counts up from zero the first time it scrolls into view.
 * The server renders the final value, so it reads correctly without JavaScript and for screen readers,
 * and the box keeps its final width while counting so nothing around it moves.
 */
export function CountUp({ to, decimals = 0, prefix = "", suffix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const text = el?.firstChild;
    if (!el || !text || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const show = (n: number) => (text.nodeValue = `${prefix}${format(n, decimals)}${suffix}`);
    const box = el.getBoundingClientRect();
    el.style.minWidth = `${box.width}px`;
    if (box.top > window.innerHeight) show(0); // below the fold: start from zero, out of sight
    let raf = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 1600);
        show(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      show(to);
    };
  }, [to, decimals, prefix, suffix]);

  return (
    <span ref={ref} className="count-up">
      {`${prefix}${format(to, decimals)}${suffix}`}
    </span>
  );
}
