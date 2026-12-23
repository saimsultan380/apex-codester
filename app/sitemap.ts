import type { MetadataRoute } from "next";
import { publicRoutes } from "@/lib/public-routes";
import { canonicalUrl, deploymentNoindex } from "@/lib/site-url";

// Structured data and internal links were updated across these routes on this date.
const lastModified = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  if (deploymentNoindex) return [];
  return publicRoutes.map((path) => ({ url: canonicalUrl(path), lastModified }));
}
