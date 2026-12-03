"use client";

import { useEffect } from "react";

/* Only for a real mouse, and never when the visitor asks for less motion. Touch screens get none of this. */
const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const MAGNET = "[data-magnet]";
const TILT = ".jc-media, .card-media";
const VIEW = ".jc-media, .card-media > a, .hv-card-img";
const SPOT_FRAME = ".hv-frame";

/** How far a magnetic button follows the pointer, as a share of the pointer's offset from its centre. */
const PULL = 0.28;
/** Largest card tilt, in degrees. */
const TILT_X = 7;
const TILT_Y = 9;

function clearMagnet(el: HTMLElement) {
  el.style.removeProperty("--mg-x");
  el.style.removeProperty("--mg-y");
  el.classList.remove("mg-on");
}

function clearTilt(el: HTMLElement) {
  for (const v of ["--rx", "--ry", "--bx", "--by"]) el.style.removeProperty(v);
  el.classList.remove("tilt-on");
}

/**
 * One pointer listener for every mouse-follow effect on the site:
 * magnetic buttons, product card tilt with glare, the "View" cursor and the hero spotlight.
 * Work happens at most once per frame and only writes CSS variables, transforms and classes.
 */
export function PointerFX() {
  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;

    const root = document.documentElement;
    root.classList.add("pfx");

    const bubble = document.createElement("div");
    bubble.className = "view-cur";
    bubble.setAttribute("aria-hidden", "true");
    bubble.textContent = "View";
    document.body.appendChild(bubble);

    let x = 0;
    let y = 0;
    let target: Element | null = null;
    let frame = 0;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let spot: HTMLElement | null = null;

    const tick = () => {
      frame = 0;
      const el = target;

      const m = el?.closest<HTMLElement>(MAGNET) ?? null;
      if (m !== magnet) {
        if (magnet) clearMagnet(magnet);
        magnet = m;
      }
      if (m) {
        // Measure without the current pull so the button does not chase its own offset.
        const r = m.getBoundingClientRect();
        const cx = r.left + r.width / 2 - (parseFloat(m.style.getPropertyValue("--mg-x")) || 0);
        const cy = r.top + r.height / 2 - (parseFloat(m.style.getPropertyValue("--mg-y")) || 0);
        m.style.setProperty("--mg-x", `${((x - cx) * PULL).toFixed(1)}px`);
        m.style.setProperty("--mg-y", `${((y - cy) * PULL).toFixed(1)}px`);
        m.classList.add("mg-on");
      }

      const t = el?.closest<HTMLElement>(TILT) ?? null;
      if (t !== tilt) {
        if (tilt) clearTilt(tilt);
        tilt = t;
      }
      if (t) {
        // The card's own box is never rotated, so it gives a steady frame to measure against.
        const box = (t.parentElement ?? t).getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (x - box.left) / t.offsetWidth));
        const py = Math.min(1, Math.max(0, (y - box.top) / t.offsetHeight));
        t.style.setProperty("--rx", `${((0.5 - py) * TILT_X * 2).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${((px - 0.5) * TILT_Y * 2).toFixed(2)}deg`);
        t.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        t.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        // the bag drifts a little further than the card turns, so it reads as standing off the background
        t.style.setProperty("--bx", `${((px - 0.5) * 18).toFixed(1)}px`);
        t.style.setProperty("--by", `${((py - 0.5) * 12).toFixed(1)}px`);
        t.classList.add("tilt-on");
      }

      const showView = !!el?.closest(VIEW);
      bubble.classList.toggle("on", showView);
      bubble.style.translate = `${x}px ${y}px`;

      const frameEl = el?.closest<HTMLElement>(SPOT_FRAME) ?? null;
      const s = frameEl?.querySelector<HTMLElement>(".hv-spot") ?? null;
      if (s !== spot) {
        spot?.classList.remove("on");
        spot = s;
      }
      if (s && frameEl) {
        const r = frameEl.getBoundingClientRect();
        s.style.translate = `${(x - r.left).toFixed(0)}px ${(y - r.top).toFixed(0)}px`;
        s.classList.add("on");
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      target = null;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      if (magnet) clearMagnet(magnet);
      if (tilt) clearTilt(tilt);
      bubble.remove();
      root.classList.remove("pfx");
    };
  }, []);

  return null;
}
