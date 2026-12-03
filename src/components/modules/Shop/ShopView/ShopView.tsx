"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/shared/Icon";
import { ShopCard } from "@/components/modules/Catalog/ShopCard/ShopCard";
import { COLLECTION_LABEL, COLLECTIONS, countIn, inCollection } from "@/data/collections";
import type { Collection } from "@/types/product.types";
import { CollectionHero } from "./CollectionHero";
import { FilterPanel } from "./FilterPanel";
import { PromoTile } from "./PromoTile";
import { ACTIVE_LABEL, NO_FILTERS, passes, SORTS, sortProducts, type FilterGroup, type Filters, type SortId } from "./shopFilters";
import { useLoadMore } from "./useLoadMore";

export function ShopView({ initial }: { initial: Collection }) {
  const router = useRouter();
  const [coll, setColl] = useState<Collection>(initial);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<SortId>("featured");

  const inColl = inCollection(coll);
  const list = sortProducts(
    inColl.filter((p) => passes(p, filters)),
    sort,
  );
  const { shown, loading, loadMore, sentinel } = useLoadMore(coll + JSON.stringify(filters));
  const visible = list.slice(0, shown);
  const cut = Math.min(5, visible.length);
  const word = coll === "tea" ? (list.length === 1 ? "tea" : "teas") : list.length === 1 ? "product" : "products";

  const pickColl = (c: Collection) => {
    setColl(c);
    setFilters(NO_FILTERS);
    router.replace(c === "all" ? "/shop" : `/shop?c=${c}`, { scroll: false });
  };

  const toggle = (g: FilterGroup, opt: string) => setFilters((f) => ({ ...f, [g]: f[g].includes(opt) ? f[g].filter((o) => o !== opt) : [...f[g], opt] }));

  const active = (Object.keys(filters) as FilterGroup[]).flatMap((g) => filters[g].map((o) => ({ g, o })));

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" onClick={() => pickColl("all")}>
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">
            {COLLECTION_LABEL[coll]}
          </span>
        </nav>

        <CollectionHero coll={coll} />

        <div className="coll-pills mo-rise" style={{ "--d": 0.45 } as CSSProperties} role="tablist" aria-label="Collections">
          {COLLECTIONS.map((c) => (
            <button key={c.id} role="tab" className={c.id === coll ? "chip on" : "chip"} aria-selected={c.id === coll} onClick={() => pickColl(c.id)}>
              {c.label} <span className="n">{countIn(c.id)}</span>
            </button>
          ))}
        </div>

        <div className="shop mo-rise" style={{ "--d": 0.6 } as CSSProperties}>
          <FilterPanel products={inColl} filters={filters} onToggle={toggle} />
          <div>
            <div className="toolbar">
              <p className="count" aria-live="polite">
                <b className="text-ink">{list.length}</b> {word}
              </p>
              <label className="sort">
                Sort by{" "}
                <select className="sel" value={sort} onChange={(e) => setSort(e.target.value as SortId)}>
                  {SORTS.map(([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {active.length > 0 && (
              <div className="active-f">
                {active.map(({ g, o }) => (
                  <button key={g + o} onClick={() => toggle(g, o)} aria-label={`Remove filter ${ACTIVE_LABEL[o]}`}>
                    {ACTIVE_LABEL[o]} <Icon name="close" />
                  </button>
                ))}
                <button className="clear-all" onClick={() => setFilters(NO_FILTERS)}>
                  Clear all
                </button>
              </div>
            )}

            {list.length === 0 && (
              <div className="empty rounded-[20px] bg-tile">
                <div className="ei bg-paper">
                  <Icon name="search" />
                </div>
                <b>No matches</b>
                <p>Try removing a filter to see more coffee.</p>
                <button className="btn btn-ink" onClick={() => setFilters(NO_FILTERS)}>
                  Clear filters
                </button>
              </div>
            )}

            <div className="grid3 mo-grid">
              {visible.slice(0, cut).map((p) => (
                <ShopCard key={p.id} p={p} />
              ))}
              {visible.length > 0 && <PromoTile />}
              {visible.slice(cut).map((p) => (
                <ShopCard key={p.id} p={p} />
              ))}
            </div>

            {list.length > shown && (
              <div className="loader" ref={sentinel}>
                {loading ? (
                  <>
                    <span className="spin" aria-hidden="true" />
                    Loading more coffee
                  </>
                ) : (
                  <button className="btn btn-line btn-sm" onClick={loadMore}>
                    <span>Show more ({list.length - shown})</span>
                  </button>
                )}
              </div>
            )}
            {list.length > 6 && list.length <= shown && (
              <p className="loader pt-12">
                <span>
                  You have seen all {list.length} {word}.
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
