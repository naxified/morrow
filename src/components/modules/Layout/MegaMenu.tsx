import Link from "next/link";
import { countIn, COLLECTION_LABEL } from "@/data/collections";
import { PRODUCT_BY_ID } from "@/data/products";
import { tint } from "@/lib/tint";
import type { Collection } from "@/types/product.types";

export const MEGA_COFFEE: Collection[] = ["all", "blends", "single", "flavored", "fairtrade"];
export const MEGA_MORE: Collection[] = ["pods", "tea", "south-america", "africa"];

export function shopHref(col: Collection) {
  return col === "all" ? "/shop" : `/shop?c=${col}`;
}

function List({ items, onPick }: { items: Collection[]; onPick: () => void }) {
  return (
    <div className="mega-list">
      {items.map((c) => (
        <Link key={c} href={shopHref(c)} onClick={onPick}>
          {COLLECTION_LABEL[c]}
          <span className="n">{countIn(c)}</span>
        </Link>
      ))}
    </div>
  );
}

export function MegaMenu({ onPick }: { onPick: () => void }) {
  const feat = [
    { title: "Best sellers", sub: "Shop the top 4", bg: tint("#F2683A", 0.8), img: PRODUCT_BY_ID.daybreak.images.cut, href: "/shop" },
    { title: "New: Morning Chai", sub: "Spiced black tea", bg: tint("#C4502C", 0.82), img: PRODUCT_BY_ID.chai.images.cut, href: "/product/chai" },
  ];
  return (
    <div className="mega" role="region" aria-label="Shop menu">
      <div className="wrap mega-in">
        <div>
          <h4>Coffee</h4>
          <List items={MEGA_COFFEE} onPick={onPick} />
        </div>
        <div>
          <h4>More</h4>
          <List items={MEGA_MORE} onPick={onPick} />
        </div>
        <div className="mega-feat">
          {feat.map((f) => (
            <Link key={f.title} className="mega-card" href={f.href} onClick={onPick} style={{ background: f.bg }}>
              <b>{f.title}</b>
              <span>{f.sub}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.img} alt="" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
