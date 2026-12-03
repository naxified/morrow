import { Logo } from "@/components/shared/Logo";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-(--gut) py-24 text-center">
      <Logo className="text-[40px]" />
      <h1 className="max-w-[16ch] text-[56px] leading-none font-semibold tracking-[-0.045em] max-md:text-[40px]">
        Roasted Tuesday. <em className="font-serif font-normal text-accent italic">Yours by Friday.</em>
      </h1>
      <p className="max-w-[46ch] text-lg text-ink-2">The new Morrow store is brewing. Check back soon.</p>
    </main>
  );
}
