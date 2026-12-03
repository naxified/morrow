"use client";

import Link from "next/link";

/** Shown when a page fails to render. "Try again" re-renders the page without a full reload. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="empty rounded-[20px] bg-tile py-24">
          <b>Something went wrong on this page</b>
          <p>Your cart is safe. Try again, or head back to the shop.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button className="btn btn-ink" onClick={reset}>
              Try again
            </button>
            <Link className="btn btn-line" href="/shop">
              Shop coffee
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
