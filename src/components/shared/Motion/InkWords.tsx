import type { CSSProperties } from "react";

/**
 * Splits text into words that ink in one after another as their heading scrolls through the view.
 * `from` continues the count when one heading is built from several pieces (plain text, em, a muted span).
 * The words read normally to screen readers; only the styling is per word.
 */
export function InkWords({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="ink-w" style={{ "--i": from + i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
