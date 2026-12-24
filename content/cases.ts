import { projects } from "@/content/home";

export const workPage = {
  eyebrow: "Work",
  title: "Selected work",
  accent: "you can explore.",
  lede: "Explore four projects in architecture, construction, résumé writing, and payments. Each gallery shows the site’s pages and details.",
} as const;

export const cases = projects;

export function getCase(slug: string) {
  return cases.find((item) => item.href === `/work/${slug}/`);
}

export function getNextCase(slug: string) {
  const index = cases.findIndex((item) => item.href === `/work/${slug}/`);
  if (index < 0) return undefined;
  return cases[(index + 1) % cases.length];
}
