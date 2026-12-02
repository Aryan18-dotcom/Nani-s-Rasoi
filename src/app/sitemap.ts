import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/privacy-policy",
    "/terms-and-conditions",
    "/delivery-policy",
    "/refund-cancellation-policy",
  ];
  return paths.map((path) => ({ url: new URL(path, config.website.url).toString() }));
}
