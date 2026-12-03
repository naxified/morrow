"use client";

import type { ReactNode } from "react";
import { useSmoothWheel } from "@/hooks/useSmoothWheel";
import { MotionLayer } from "@/components/shared/Motion/MotionLayer";
import { PointerFX } from "@/components/shared/Motion/PointerFX";
import { ScrollAids } from "@/components/shared/Motion/ScrollAids";
import { RouteSettled } from "@/components/shared/Motion/RouteSettled";
import { StoreUIProvider } from "@/components/modules/Store/StoreUI";
import { AnnouncementBar } from "./AnnouncementBar";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { SearchPanel } from "./SearchPanel";
import { Toast } from "./Toast";

/** Everything around a page: announcement, header, footer and the overlays they open. */
export function StoreShell({ children }: { children: ReactNode }) {
  useSmoothWheel();
  return (
    <StoreUIProvider>
      <div className="m">
        <a className="sr" href="#main">
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SearchPanel />
        <CartDrawer />
        <MobileNav />
        <Toast />
        <MotionLayer />
        <PointerFX />
        <ScrollAids />
        <RouteSettled />
      </div>
    </StoreUIProvider>
  );
}
