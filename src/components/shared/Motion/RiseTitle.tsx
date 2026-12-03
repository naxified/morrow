import { Fragment, type CSSProperties, type ReactNode } from "react";

/** Splits a line into letters that rise one after another out of the line's mask. Words stay unbroken. */
function Letters({ text }: { text: string }) {
  let n = 0;
  return (
    <span className="rise-letters">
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
 * The page-hero heading used across the site: the first line rises letter by letter, the serif accent
 * on the second line is inked in like a pen stroke and catches a light every few seconds.
 * Screen readers get the plain sentence once; the animated copy is hidden from them.
 * Everything is CSS, so with JavaScript off or reduced motion the heading simply shows.
 */
export function RiseTitle({ text, accent, after = "", as: Tag = "h1", id, className = "" }: RiseTitleProps) {
  const sentence = [text, accent ? `${accent}${after}` : after.trim()].filter(Boolean).join(" ");
  return (
    <Tag id={id} className={`rise ${className}`.trim()}>
      <span className="sr">{sentence}</span>
      <span className="ln ln-1" aria-hidden="true">
        <Letters text={text} />
      </span>
      {(accent || after) && (
        <span className="ln ln-2" aria-hidden="true">
          <span>
            {accent && <em className="rise-ink">{accent}</em>}
            {after}
          </span>
        </span>
      )}
    </Tag>
  );
}
