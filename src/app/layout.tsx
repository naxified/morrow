import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

const logo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Morrow Coffee Roasters",
  description: "Fresh roasted coffee, roasted Tuesday and yours by Friday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${logo.variable} ${serif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
