import type { ReactNode } from "react";

interface Value {
  title: string;
  text: string;
  className: string;
  icon: ReactNode;
}

const VALUES: Value[] = [
  {
    title: "Kinder packaging",
    text: "Recyclable bags, compostable pods and shipping boxes made from recycled cardboard.",
    className: "bg-accent text-white",
    icon: (
      <>
        <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
        <path d="M5 19 13 11" />
      </>
    ),
  },
  {
    title: "Fair by default",
    text: "We share what we pay for every coffee and visit our partner farms each harvest.",
    className: "bg-dark text-white",
    icon: (
      <>
        <path d="M12 21s-7-4.2-7-9.5V6l7-3 7 3v5.5C19 16.8 12 21 12 21z" />
        <path d="M9 11.5c1 1.5 2 2 3 2s2-.5 3-2" />
      </>
    ),
  },
  {
    title: "Taste guarantee",
    text: "If you do not love it, we send another coffee or refund you. No forms, no fuss.",
    className: "bg-tile [&_.v-ic]:bg-paper",
    icon: (
      <>
        <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

export function Values() {
  return (
    <section className="sec" aria-labelledby="val-h">
      <h2 id="val-h" className="sr">
        What we stand for
      </h2>
      <div className="wrap">
        <div className="values">
          {VALUES.map((v) => (
            <div key={v.title} className={`v-card ${v.className}`}>
              <span className="v-ic">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  {v.icon}
                </svg>
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
