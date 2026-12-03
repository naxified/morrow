"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIn } from "@/components/shared/ArrowIn";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { ProductCard } from "@/components/modules/Catalog/ProductCard/ProductCard";
import { PRODUCT_BY_ID, PRODUCTS } from "@/data/products";
import type { Collection } from "@/types/product.types";

type Tab = "best" | Extract<Collection, "blends" | "single" | "flavored" | "pods" | "tea">;

const TABS: [Tab, string][] = [
  ["best", "Best sellers"],
  ["blends", "Blends"],
  ["single", "Single origin"],
  ["flavored", "Flavored"],
  ["pods", "Pods"],
  ["tea", "Tea"],
];
const BEST = ["daybreak", "salted-caramel", "night-shift", "guji"];

export function ShopShelf() {
  const [tab, setTab] = useState<Tab>("best");
  const list = tab === "best" ? BEST.map((id) => PRODUCT_BY_ID[id]) : PRODUCTS.filter((p) => p.col.includes(tab)).slice(0, 4);

  return (
    <section className="hv-sec jx-shop" aria-labelledby="shop-h">
      <div className="wrap">
        <div className="hv-head hx-up">
          <div>
            <Eyebrow>Fresh this week</Eyebrow>
            <h2 id="shop-h" className="hv-h2">
              Pick your <em>bag.</em>
            </h2>
          </div>
          <div className="hv-seg" role="tablist" aria-label="Filter coffees">
            {TABS.map(([id, label]) => (
              <button key={id} className={id === tab ? "on" : ""} role="tab" aria-selected={id === tab} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="jx-grid hx-grid" key={tab}>
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        <div className="hx-more hx-up">
          <Link className="btn btn-line btn-ar" href="/shop" data-magnet>
            Shop all coffee and tea <ArrowIn />
          </Link>
        </div>
      </div>
    </section>
  );
}
