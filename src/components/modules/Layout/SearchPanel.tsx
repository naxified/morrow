"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { PRODUCT_BY_ID, PRODUCTS } from "@/data/products";
import { money } from "@/lib/money";
import { matches } from "@/lib/product";

const POPULAR = [
  { label: "Salted caramel", q: "Salted caramel" },
  { label: "Decaf", q: "Decaf" },
  { label: "Pods", q: "Pods" },
  { label: "Dark roast", q: "dark" },
  { label: "Tea", q: "Tea" },
];
const BEST = ["daybreak", "salted-caramel", "night-shift", "guji"];

export function SearchPanel() {
  const ui = useStoreUI();
  const [q, setQ] = useState("");
  if (!ui.searchOpen) return null;

  const close = () => ui.setSearchOpen(false);
  const query = q.trim();
  const found = query ? PRODUCTS.filter((p) => matches(p, query)) : BEST.map((id) => PRODUCT_BY_ID[id]);
  const title = query ? `${found.length} ${found.length === 1 ? "result" : "results"}` : "Best sellers";

  return (
    <>
      <div className="scrim" onClick={close} />
      <div className="search" role="dialog" aria-modal="true" aria-label="Search the shop" onKeyDown={(e) => e.key === "Escape" && close()}>
        <div className="wrap">
          <div className="search-bar">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Search coffee, pods and tea"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
              autoFocus
            />
            <button className="icon-btn" aria-label="Close search" onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <div className="search-cols">
            <div>
              <h5>Popular searches</h5>
              <div className="pop-list">
                {POPULAR.map((t) => (
                  <button key={t.label} className="chip" onClick={() => setQ(t.q)}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h5>{title}</h5>
              {found.length > 0 ? (
                <div className="sugs">
                  {found.slice(0, 8).map((p) => (
                    <Link key={p.id} className="sug" href={`/product/${p.id}`} onClick={close}>
                      <div className="th">
                        <img src={p.images.img} alt="" />
                      </div>
                      <div>
                        <b>{p.name}</b>
                        <span>
                          {p.tag} · {money(p.price)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="no-res">No matches for &ldquo;{q}&rdquo;. Try caramel, decaf or pods.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
