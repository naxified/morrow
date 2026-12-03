import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Morrow Coffee Roasters",
    short_name: "Morrow",
    description: "Fresh roasted coffee, roasted Tuesday and yours by Friday.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111112",
    icons: [
      { src: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },    ],
  };
}
