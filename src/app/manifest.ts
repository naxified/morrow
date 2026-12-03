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
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
