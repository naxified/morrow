"use client";

import { useEffect, type DependencyList, type RefObject } from "react";

/**
 * Slides one shared pill under the nav item being pointed at or focused, and back to the
 * current page's item when the pointer leaves. Expects a `.nav-pill` span inside the nav.
 */
export function useNavPill(ref: RefObject<HTMLElement | null>, deps: DependencyList) {
  useEffect(() => {
    const nav = ref.current;
    const pill = nav?.querySelector<HTMLElement>(".nav-pill");
    if (!nav || !pill) return;
    const items = [...nav.querySelectorAll<HTMLElement>(":scope > a, :scope > button")];

    const moveTo = (el: HTMLElement | null) => {
      pill.classList.toggle("on", !!el);
      if (!el) return;
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.translate = `${el.offsetLeft}px 0`;
    };
    // The pill itself carries an "on" class too, so look only at the links and buttons.
    const home = () => moveTo(nav.querySelector<HTMLElement>(":scope > a.on, :scope > button.on"));
    const enter = (e: Event) => moveTo(e.currentTarget as HTMLElement);

    // The nav must be the pill's positioning parent before anything is measured against it.
    nav.classList.add("has-pill");
    home();
    // Place it without sliding the first time, then let later moves glide.
    const frame = requestAnimationFrame(() => pill.classList.add("ready"));
    items.forEach((i) => {
      i.addEventListener("pointerenter", enter);
      i.addEventListener("focus", enter);
    });
    nav.addEventListener("pointerleave", home);
    nav.addEventListener("focusout", home);
    return () => {
      cancelAnimationFrame(frame);
      items.forEach((i) => {
        i.removeEventListener("pointerenter", enter);
        i.removeEventListener("focus", enter);
      });
      nav.removeEventListener("pointerleave", home);
      nav.removeEventListener("focusout", home);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
