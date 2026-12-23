import type { Metadata } from "next";
import { site } from "@/content/site";
import { canonicalUrl, siteOrigin } from "@/lib/site-url";

export function pageMetadata(path: string, title: string, description: string, image = "/footer-bg.jpg"): Metadata {
  const url = canonicalUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} — ${site.name}`,
      description,
      url,
      images: [new URL(image, siteOrigin).href],
    },
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

export function serializeSchema(schema: object) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
