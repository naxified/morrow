import type { Metadata } from "next";
import { CtaBand } from "@/components/modules/Story/CtaBand/CtaBand";
import { Faq } from "@/components/modules/Story/Faq/Faq";
import { Mission } from "@/components/modules/Story/Mission/Mission";
import { Process } from "@/components/modules/Story/Process/Process";
import { StoryHero } from "@/components/modules/Story/StoryHero/StoryHero";
import { Values } from "@/components/modules/Story/Values/Values";

export const metadata: Metadata = {
  title: "Our story · Morrow Coffee Roasters",
  description: "A small Portland roastery with one promise: coffee that is fresh, easy to love and shows up right when you need it.",
};

export default function StoryPage() {
  return (
    <>
      <StoryHero />
      <Mission />
      <Process />
      <Values />
      <Faq />
      <CtaBand />
    </>
  );
}
