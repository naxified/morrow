import { cn } from "@/lib/utils";

/** Small label above a section heading, with the accent dot. */
export function Eyebrow({ children, light, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("hv-eyebrow", light && "light", className)}>
      <span className="dot" aria-hidden="true" />
      {children}
    </p>
  );
}
