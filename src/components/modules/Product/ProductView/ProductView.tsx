"use client";

import Link from "next/link";
import { useRef } from "react";
import { ProductReviews } from "@/components/modules/Product/ProductReviews/ProductReviews";
import type { Product } from "@/types/product.types";
import { BrewBand } from "./BrewBand";
import { BuyBox } from "./BuyBox";
import { Gallery } from "./Gallery";
import { CATEGORY_LABEL, galleryFor } from "./productHelpers";
import { Related } from "./Related";
import { StickyBuy } from "./StickyBuy";
import { usePastElement } from "./usePastElement";
import { usePurchase } from "./usePurchase";

export function ProductView({ p }: { p: Product }) {
  const buy = usePurchase(p);
  const { ref: buyRef, past } = usePastElement<HTMLDivElement>();
  const reviewsRef = useRef<HTMLElement>(null);

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop?c=${p.cat}`}>{CATEGORY_LABEL[p.cat]}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">
            {p.name}
          </span>
        </nav>
        <section className="pdp" aria-label={p.name}>
          <Gallery images={galleryFor(p)} />
          <BuyBox p={p} buy={buy} buyRef={buyRef} onReviews={() => reviewsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} />
        </section>
      </div>
      <BrewBand p={p} />
      <Related p={p} />
      <ProductReviews ref={reviewsRef} p={p} />
      <StickyBuy p={p} buy={buy} show={past} />
    </>
  );
}
