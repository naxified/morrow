"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/shared/Icon";

/** Past this many screens of scrolling the back-to-top button appears. */
const SHOW_AFTER = 1.4;

/**
 * A thin reading-progress line along the top of the window and a back-to-top button.
 * The line is driven by the page's scroll timeline in CSS; this component only tracks
 * whether the visitor is far enough down to need the button.
 */
export function ScrollAids() {
  const [far, setFar] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setFar(window.scrollY > window.innerHeight * SHOW_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="scroll-line" aria-hidden="true" />
      <button className={far ? "to-top on" : "to-top"} aria-label="Back to top" tabIndex={far ? 0 : -1} aria-hidden={!far} onClick={toTop}>
        <Icon name="arrowUp" />
      </button>
    </>
  );
}
