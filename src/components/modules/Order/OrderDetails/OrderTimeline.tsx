import type { TimelineStep } from "@/types/order.types";

/** Placed, roasting, on its way, delivered. The current step is half filled in the accent colour. */
export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  if (steps.length === 0) return null;
  return (
    <ol className="steps" aria-label="Order progress">
      {steps.map((s) => (
        <li key={s.key} className={s.state} aria-current={s.state === "current" ? "step" : undefined}>
          {s.label}
        </li>
      ))}
    </ol>
  );
}
