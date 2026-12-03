import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { ShopCard } from "@/components/modules/Catalog/ShopCard/ShopCard";
import { PRODUCT_BY_ID } from "@/data/products";
import { RELATED } from "@/data/productContent";
import type { Product } from "@/types/product.types";
import { CATEGORY_LABEL } from "./productHelpers";

const FALLBACK = ["daybreak", "salted-caramel", "night-shift", "guji"];

export function Related({ p }: { p: Product }) {
  const ids = (RELATED[p.id] ?? FALLBACK).filter((id) => id !== p.id).slice(0, 4);
  const cat = CATEGORY_LABEL[p.cat];
  return (
    <section aria-labelledby="rel-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Pairs well</p>
            <h2 id="rel-h" className="h2 mt-3">
              You may also like
            </h2>
          </div>
          <Link className="link" href={`/shop?c=${p.cat}`}>
            <span>Shop {cat.toLowerCase()}</span>
            <Icon name="arrowRight" small />
          </Link>
        </div>
        <div className="grid4">
          {ids.map((id) => (
            <ShopCard key={id} p={PRODUCT_BY_ID[id]} />
          ))}
        </div>
      </div>
    </section>
  );
}
