import { cases } from "@/content/cases";
import { allServiceSlugs } from "@/content/services";

export const publicRoutes = [
  "/", "/about/", "/process/", "/contact/", "/work/", "/services/",
  ...allServiceSlugs().map((slug) => `/services/${slug}/`),
  ...cases.map((item) => item.href),
];
