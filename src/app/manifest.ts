import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Thimar · ثمار",
    short_name: "Thimar",
    description: "A CMA-licensed, Shariah-compliant investment platform. Fractional sukuk and funds from 100 SAR.",
    start_url: "/",
    display: "standalone",
    background_color: "#080B14",
    theme_color: "#080B14",
    lang: "ar",
    dir: "rtl",
    categories: ["finance", "business"],
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
