import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import type { Product } from "@/types/product.types";
import { FILTER_OPTIONS, hasOption, passes, type FilterGroup, type Filters } from "./shopFilters";

interface Props {
  products: Product[];
  filters: Filters;
  onToggle: (group: FilterGroup, opt: string) => void;
}

/** Tick boxes for each filter group. Counts show what you would get if you ticked that box. */
export function FilterPanel({ products, filters, onToggle }: Props) {
  return (
    <aside className="filters" aria-label="Filters">
      {(Object.keys(FILTER_OPTIONS) as FilterGroup[]).map((g) => {
        const rows = FILTER_OPTIONS[g].opts
          .map(([id, label]) => ({ id, label, on: filters[g].includes(id), n: products.filter((p) => passes(p, filters, g) && hasOption(p, g, id)).length }))
          .filter((r) => r.n > 0 || r.on);
        return (
          <div className="fgroup" key={g}>
            <h4>{FILTER_OPTIONS[g].title}</h4>
            {rows.map((r) => (
              <button key={r.id} className={r.on ? "check on" : "check"} role="checkbox" aria-checked={r.on} onClick={() => onToggle(g, r.id)}>
                <span className="bx">
                  <Icon name="check" />
                </span>
                {r.label}
                <span className="ct">{r.n}</span>
              </button>
            ))}
          </div>
        );
      })}
      <div className="f-help">
        <b>Not sure where to start?</b>
        <p>Most people love Daybreak, our smooth house blend.</p>
        <Link href="/product/daybreak">
          Try Daybreak <Icon name="arrowRight" small />
        </Link>
      </div>
    </aside>
  );
}
