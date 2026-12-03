import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import "@/styles/morrow.css";
import "@/styles/checkout.css";
import { StoreShell } from "@/components/modules/Layout/StoreShell";

const sans = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

const logo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL, so share images resolve to the live domain.
const site =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Morrow Coffee Roasters",
  description: "Fresh roasted coffee, roasted Tuesday and yours by Friday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${logo.variable} ${serif.variable}`}>
      <body>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
