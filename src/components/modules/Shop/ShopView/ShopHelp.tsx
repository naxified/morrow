import Link from "next/link";

// Soft icon backdrops are illustration tints from the design.
const CARDS = [
  {
    href: "/product/daybreak",
    bg: "#FCE1D6",
    title: "New to Morrow?",
    text: "Start with Daybreak, our best seller.",
    icon: (
      <>
        <path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" />
        <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
        <path d="M8 3v2M12 3v2" />
      </>
    ),
  },
  {
    href: "/shop?c=flavored",
    bg: "#F7E3CC",
    title: "Like it sweet?",
    text: "Flavored coffee, zero sugar.",
    icon: <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1.2 2.6 2.5 3 0-3-1-5 0-8z" />,
  },
  {
    href: "/shop?c=pods",
    bg: "#E6E6EA",
    title: "In a rush?",
    text: "Compostable single-serve pods.",
    icon: (
      <>
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9" />
        <path d="M20 4v5h-5" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15" />
        <path d="M4 20v-5h5" />
      </>
    ),
  },
];

export function ShopHelp() {
  return (
    <section className="sec" aria-labelledby="help-h">
      <div className="wrap">
        <div className="shop-help">
          <div>
            <p className="eyebrow">Need a hand?</p>
            <h2 id="help-h" className="h2 mt-3">
              Find your
              <br />
              perfect cup
            </h2>
          </div>
          <div className="help-cards">
            {CARDS.map((c) => (
              <Link key={c.title} href={c.href}>
                <span className="hi" style={{ background: c.bg }}>
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    {c.icon}
                  </svg>
                </span>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
