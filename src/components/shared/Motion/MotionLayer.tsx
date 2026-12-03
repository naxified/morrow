"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One-time entrance motion for content that scrolls into view.
 * Pairs each selector with the class that picks its effect in motion.css.
 * Anything that already runs its own CSS animation (the scroll-linked home sections) is skipped,
 * so nothing animates twice. Content already on screen when the page loads is left alone.
 */
const GROUPS: [selector: string, effect: string][] = [
  ["main :is(h1, h2, .dx, .statement)", "mo-h"],
  ["main :is(h1, h2, .dx, .statement, .hv-state) em", "mo-em"],
  ["main :is(.eyebrow, .lead, .sec-head p, .coll-pills, .toolbar, .faq-wrap > *, .rv-sum, .rv-tools)", "mo-up"],
  ["main :is(.card, .jc, .v-card, .rv-item, .help-cards > *, .proc > *, .stats > *, .why > *, .ty-meta > *)", "mo-card"],
  ["main :is(.band-media, .promo-tile, .coll-stack, .cta-band, .story-hero)", "mo-img"],
];

const SKIP = ".hv-hero, .hdr, .mega, .drawer, .sr, [role='dialog']";
const EFFECTS = GROUPS.map(([, effect]) => effect);

/** True when more words follow the element inside its heading, so a late entrance would break reading order. */
function wordsAfter(el: Element) {
  for (let n: Element | null = el; n && !n.matches("h1, h2, .dx, .statement, .hv-state"); n = n.parentElement) {
    for (let s = n.nextSibling; s; s = s.nextSibling) if (s.textContent?.trim()) return true;
  }
  return false;
}

/** React marks every node it has hydrated with an internal fiber key. */
const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

export function MotionLayer() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    // Once an entrance has played, drop the motion classes so the element's own hover transitions run untouched.
    const finish = (el: HTMLElement) => {
      el.classList.remove("mo", "mo-in", ...EFFECTS);
      el.style.removeProperty("--mo-i");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("mo-in");
          const delay = Number(el.style.getPropertyValue("--mo-i") || 0) * 90;
          window.setTimeout(() => finish(el), 1400 + delay);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const seen = new WeakSet<Element>();
    let retry = 0;
    const scan = () => {
      let waiting = false;
      for (const [selector, effect] of GROUPS) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (seen.has(el)) return;
          // Streamed parts of the page reach the DOM before React hydrates them. Touching their classes then
          // causes a hydration mismatch, so wait until React has claimed the node and look again.
          if (!isHydrated(el)) {
            waiting = true;
            return;
          }
          seen.add(el);
          if (el.closest(SKIP) || getComputedStyle(el).animationName !== "none") return;
          // Only content still below the fold gets an entrance; anything on screen or already scrolled past stays as it is.
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          if (effect === "mo-em" && wordsAfter(el)) return;
          if (effect === "mo-card" && el.parentElement) {
            el.style.setProperty("--mo-i", String([...el.parentElement.children].indexOf(el) % 4));
          }
          el.classList.add("mo", effect);
          io.observe(el);
        });
      }
      window.clearTimeout(retry);
      if (waiting) retry = window.setTimeout(scan, 250);
    };

    // Start once the browser is idle, so streamed parts of the page have finished hydrating before any class is added,
    // then keep watching for cards added later (filters, load more).
    let queued = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(scan);
    });
    const start = () => {
      scan();
      const main = document.querySelector("main");
      if (main) mo.observe(main, { childList: true, subtree: true });
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1200 }) : window.setTimeout(start, 300);

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cancelAnimationFrame(queued);
      window.clearTimeout(retry);
      mo.disconnect();
      io.disconnect();
      document.querySelectorAll<HTMLElement>(".mo").forEach(finish);
    };
  }, [path]);

  return null;
}
