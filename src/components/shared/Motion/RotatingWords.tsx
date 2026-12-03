import type { CSSProperties } from "react";

/**
 * Words that take turns in one spot, each flipping up out of the line as the next arrives.
 * All words share one grid cell, so the line is as wide as the longest word and nothing shifts.
 * Screen readers get the whole list once through `label`; the moving copy is hidden from them.
 */
export function RotatingWords({ words, label }: { words: string[]; label: string }) {
  return (
    <span className="rot" style={{ "--n": words.length } as CSSProperties}>
      <span className="sr">{label}</span>
      <span className="rot-box" aria-hidden="true">
        {words.map((w, i) => (
          <span key={w} className="rot-w" style={{ "--i": i } as CSSProperties}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
