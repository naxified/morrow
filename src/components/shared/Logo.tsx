import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  withWord?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-[1em]", className)}>
      <path fill="currentColor" d="M8 30a12 12 0 0 1 24 0z" />
      <path fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" d="M20 8.2v4.6M9.6 11.3l2.4 4M30.4 11.3l-2.4 4" />
    </svg>
  );
}

export function Logo({ className, withWord = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-[0.3em] text-[22px] leading-none", className)}>
      <LogoMark />
      {withWord && <span className="font-logo font-black tracking-[-0.01em] [font-stretch:125%]">MORROW</span>}
    </span>
  );
}
