"use client";

import { useEffect, useRef } from "react";
import { MEDIA } from "@/data/media";

/*
 * TEMPORARY, preview branch only: lets the team compare glaze colours for the hero cup with ?cup=<name>.
 * Read on the client after load, so the page itself stays static. Remove once a colour is chosen.
 */
const VARIANTS: Record<string, string> = {
  cream: MEDIA.cup,
  charcoal: "/images/media/cup-variants/cup-charcoal.webp",
  terracotta: "/images/media/cup-variants/cup-terracotta.webp",
  sage: "/images/media/cup-variants/cup-sage.webp",
  sand: "/images/media/cup-variants/cup-sand.webp",
  blue: "/images/media/cup-variants/cup-blue.webp",
};

export function CupVariantPreview({ alt }: { alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const pick = new URLSearchParams(window.location.search).get("cup");
    if (pick && VARIANTS[pick] && ref.current) ref.current.src = VARIANTS[pick];
  }, []);
  return <img ref={ref} src={MEDIA.cup} alt={alt} width={880} height={554} />;
}
