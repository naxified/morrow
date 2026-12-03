import type { Metadata } from "next";
import { WishlistView } from "@/components/modules/Wishlist/WishlistView/WishlistView";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";

export const metadata: Metadata = {
  title: "Your wishlist · Morrow Coffee Roasters",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head mo-seq">
          <Eyebrow>Wishlist</Eyebrow>
          <RiseTitle className="h2" text="Saved" accent="for later." />
          <p>Your favorites stay in this browser, so they are here next time you visit.</p>
        </div>
        <div className="mo-rise">
          <WishlistView />
        </div>
      </div>
    </section>
  );
}
