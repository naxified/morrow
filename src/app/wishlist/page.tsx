import type { Metadata } from "next";
import { WishlistView } from "@/components/modules/Wishlist/WishlistView/WishlistView";
import { Eyebrow } from "@/components/shared/Eyebrow";

export const metadata: Metadata = {
  title: "Your wishlist · Morrow Coffee Roasters",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <section className="pg">
      <div className="wrap">
        <div className="pg-head">
          <Eyebrow>Wishlist</Eyebrow>
          <h1 className="h2">Saved for later.</h1>
          <p>Your favorites stay in this browser, so they are here next time you visit.</p>
        </div>
        <WishlistView />
      </div>
    </section>
  );
}
