import type { Metadata } from "next";
import { Archivo, Courier_Prime, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import "@/styles/morrow.css";
import "@/styles/checkout.css";
import "@/styles/motion.css";
import { StoreShell } from "@/components/modules/Layout/StoreShell";
import { SITE_URL } from "@/lib/site";

const sans = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

const logo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: "normal" });
const mono = Courier_Prime({ variable: "--font-courier", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Morrow Coffee Roasters",
  description: "Fresh roasted coffee, roasted Tuesday and yours by Friday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${logo.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
