import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: config.business.name,
    short_name: config.business.name,
    description: config.business.description,
    start_url: "/",
    display: "standalone",
    background_color: config.branding.backgroundColor,
    theme_color: config.branding.accentColor,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
