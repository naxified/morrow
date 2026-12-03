import { Finder } from "@/components/modules/Home/Finder/Finder";
import { Hero } from "@/components/modules/Home/Hero/Hero";
import { Intro } from "@/components/modules/Home/Intro/Intro";
import { Lifestyle } from "@/components/modules/Home/Lifestyle/Lifestyle";
import { MeetDaybreak } from "@/components/modules/Home/MeetDaybreak/MeetDaybreak";
import { Newsletter } from "@/components/modules/Home/Newsletter/Newsletter";
import { Reviews } from "@/components/modules/Home/Reviews/Reviews";
import { Roastery } from "@/components/modules/Home/Roastery/Roastery";
import { ShopShelf } from "@/components/modules/Home/ShopShelf/ShopShelf";
import { Spotlight } from "@/components/modules/Home/Spotlight/Spotlight";
import { Subscription } from "@/components/modules/Home/Subscription/Subscription";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <MeetDaybreak />
      <ShopShelf />
      <Roastery />
      <Spotlight />
      <Lifestyle />
      <Finder />
      <Subscription />
      <Reviews />
      <Newsletter />
    </>
  );
}
