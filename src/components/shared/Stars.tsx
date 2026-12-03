import { stars } from "@/lib/stars";

/** Five stars filled to the nearest half for a rating. */
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {stars(rating).map((cls, i) => (
        <i key={i} className={cls} />
      ))}
    </span>
  );
}
