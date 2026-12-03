import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="empty rounded-[20px] bg-tile py-24">
          <b>We could not find that page</b>
          <p>The coffee may have sold out, or the link has a typo.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link className="btn btn-ink" href="/shop">
              Shop coffee
            </Link>
            <Link className="btn btn-line" href="/">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
