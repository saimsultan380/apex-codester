import type { MetadataRoute } from "next";
import { deploymentNoindex, siteOrigin } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(deploymentNoindex ? {} : { sitemap: `${siteOrigin}/sitemap.xml` }),
  };
}
