import { projects } from "@/content/home";

export const workPage = {
  eyebrow: "Work",
  title: "Selected work",
  accent: "you can explore.",
  lede: "Explore websites and business software for architecture, construction, payments, retail, real estate and more. See the pages and workflows in each project gallery.",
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
