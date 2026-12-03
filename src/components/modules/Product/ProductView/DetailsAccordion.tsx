"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/shared/Icon";
import { BREW_STEPS, FAQ, INGREDIENTS, MORE_ABOUT, PROFILE } from "@/data/productContent";
import type { Product, ProductSize } from "@/types/product.types";
import { contentKind, guideKind } from "./productHelpers";

function Paras({ items }: { items: string[] }) {
  return items.map((t) => <p key={t}>{t}</p>);
}

/** Description, tasting profile, brew guide, details, shipping and FAQ in folding rows. */
export function DetailsAccordion({ p, size }: { p: Product; size: ProductSize }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ desc: true });
  const isTea = p.unit === "tea";
  const prof = PROFILE[p.id] ?? [60, 60, 50, 60];
  const profLabels = isTea ? ["Strength", "Sweetness", "Spice", "Floral"] : ["Body", "Sweetness", "Acidity", "Roast"];

  const details: [string, string][] = [
    [p.unit === "pods" ? "Coffee" : "Origin", p.unit === "pods" ? (p.id === "daybreak-pods" ? "Daybreak blend" : "Night Shift blend") : p.origin],
    [isTea ? "Type" : "Process", p.process],
    ["Net weight", isTea ? `${size.label} loose leaf` : size.label],
    ["Ingredients", isTea ? INGREDIENTS[p.id] : p.cat === "flavored" ? "100% Arabica coffee, natural flavors" : "100% Arabica coffee"],
    ["Packaging", p.unit === "pods" ? "Compostable pods, recyclable box" : "Recyclable bag with one-way valve"],
  ];

  const rows: { id: string; title: string; body: ReactNode }[] = [
    { id: "desc", title: "Description", body: <Paras items={[p.desc, MORE_ABOUT[contentKind(p)]]} /> },
    {
      id: "profile",
      title: isTea ? "Flavor profile" : "Tasting profile",
      body: (
        <div className="profile">
          {profLabels.map((k, i) => (
            <div className="pr-row" key={k}>
              <span>{k}</span>
              <span className="track">
                <i style={{ width: `${prof[i]}%` }} />
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "brew",
      title: "How to brew",
      body: (
        <ol className="brew-steps">
          {BREW_STEPS[guideKind(p)].map((x, i) => (
            <li key={x}>
              <span className="n">{i + 1}</span>
              <span>{x}</span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: "details",
      title: "Details",
      body: (
        <table>
          <tbody>
            {details.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      id: "ship",
      title: "Shipping and returns",
      body: (
        <Paras
          items={[
            "Free US shipping on orders over $40 and on every subscription. Orders placed by Monday night ship with that week's Tuesday roast.",
            "Not happy with your coffee? Tell us within 30 days and we will send a different one or refund you. No need to send anything back.",
          ]}
        />
      ),
    },
    { id: "faq", title: "Questions", body: <Paras items={FAQ[guideKind(p)]} /> },
  ];

  return (
    <div className="acc">
      {rows.map((r) => {
        const on = !!open[r.id];
        return (
          <div key={r.id} className={on ? "acc-item open" : "acc-item"}>
            <button className="acc-btn" aria-expanded={on} onClick={() => setOpen((o) => ({ ...o, [r.id]: !on }))}>
              {r.title}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </button>
            {on && <div className="acc-body">{r.body}</div>}
          </div>
        );
      })}
    </div>
  );
}
