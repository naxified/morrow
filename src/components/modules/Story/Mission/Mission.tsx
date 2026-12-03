import { CountUp } from "@/components/shared/Motion/CountUp";

const STATS = [
  { value: "48 h", count: 48, suffix: " h", label: "From our roaster to your door, every week" },
  { value: "12", count: 12, suffix: "", label: "Partner farms and co-ops we buy from by name" },
  { value: "100%", count: 100, suffix: "%", label: "Arabica coffee, traceable to the region" },
  { value: "0 g", count: 0, suffix: " g", label: "Sugar in our flavored coffee. Ever." },
];

export function Mission() {
  return (
    <section className="sec" aria-labelledby="mis-h">
      <div className="wrap">
        <p className="eyebrow" id="mis-h">
          Why we exist
        </p>
        <p className="statement rv mt-[18px]">
          We started Morrow because great coffee should not need a <em>barista degree.</em> Just fresh beans, honest prices and a bag that arrives right on
          time.
        </p>
        <div className="stats">
          {STATS.map((s) => (
            <div className="rv" key={s.value}>
              <b>{s.count ? <CountUp to={s.count} suffix={s.suffix} /> : s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
