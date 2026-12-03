import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Splits a line into letters that rise one after another out of the line's mask. Words stay unbroken. */
function Letters({ text, className = "rise-letters" }: { text: string; className?: string }) {
  let n = 0;
  return (
    <span className={className}>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="w">
            {[...word].map((ch) => (
              <span className="ch" key={n} style={{ "--i": n++ } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

interface RiseTitleProps {
  /** First line, raised letter by letter. */
  text: string;
  /** Serif accent on the second line, inked in left to right. */
  accent?: string;
  /** Plain words after the accent on the second line, e.g. " for." */
  after?: string;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * The page-hero heading used across the site. It plays in reading order: the first line rises letter by
 * letter, then the accent on the second line is inked in, then any words after it rise. `--n` (the first
 * line's letter count) lets the CSS start each step when the one before has finished.
 * Screen readers get the plain sentence once; the animated copy is hidden from them.
 * Everything is CSS, so with JavaScript off or reduced motion the heading simply shows.
 */
export function RiseTitle({ text, accent, after = "", as: Tag = "h1", id, className = "" }: RiseTitleProps) {
  const sentence = [text, accent ? `${accent}${after}` : after.trim()].filter(Boolean).join(" ");
  const letters = text.replace(/\s/g, "").length;
  return (
    <Tag id={id} className={`rise ${className}`.trim()} style={{ "--n": letters } as CSSProperties}>
      <span className="sr">{sentence}</span>
      <span className="ln ln-1" aria-hidden="true">
        <Letters text={text} />
      </span>
      {(accent || after) && (
        <span className="ln ln-2" aria-hidden="true">
          <span>
            {accent && <em className="rise-ink">{accent}</em>}
            {after && (accent ? <>{after.startsWith(" ") && " "}<Letters text={after.trim()} className="rise-letters rise-after" /></> : after)}
          </span>
        </span>
      )}
    </Tag>
  );
}
