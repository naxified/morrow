import Link from "next/link";

export function LogoMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path className="lm-sun" fill="currentColor" d="M8 30a12 12 0 0 1 24 0z" />
      <path className="lm-rays" pathLength={1} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" d="M20 8.2v4.6M9.6 11.3l2.4 4M30.4 11.3l-2.4 4" />
    </svg>
  );
}

/** The sunrise mark with the wide MORROW wordmark. Links home unless `asLink` is false. */
export function Logo({ asLink = true }: { asLink?: boolean }) {
  const inner = (
    <>
      <LogoMark />
      <span className="logo-word">MORROW</span>
    </>
  );
  if (!asLink) return <span className="logo">{inner}</span>;
  return (
    <Link className="logo" href="/" aria-label="Morrow Coffee Roasters, home">
      {inner}
    </Link>
  );
}
