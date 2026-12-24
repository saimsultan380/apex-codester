export type ProjectImage = { src: string; title: string; width: number; height: number };

export const projectGalleries: Partial<Record<string, ProjectImage[]>> = {
  "archiloom-studio": [
    { src: "/work/gallery/archiloom-studio-1.webp", title: "Homepage", width: 1904, height: 963 },
    { src: "/work/gallery/archiloom-studio-2.webp", title: "Packages", width: 1904, height: 964 },
    { src: "/work/gallery/archiloom-studio-3.webp", title: "Featured projects", width: 1905, height: 961 },
    { src: "/work/gallery/archiloom-studio-4.webp", title: "Contact and footer", width: 1906, height: 964 },
  ],
  "alphaline-construction": [
    { src: "/work/gallery/alphaline-construction-1.webp", title: "Homepage", width: 1912, height: 962 },
    { src: "/work/gallery/alphaline-construction-2.webp", title: "Roofing and construction services", width: 1913, height: 966 },
    { src: "/work/gallery/alphaline-construction-3.webp", title: "Working process", width: 1913, height: 963 },
    { src: "/work/gallery/alphaline-construction-4.webp", title: "Contact and footer", width: 1908, height: 965 },
  ],
  "pay-flow": [
    { src: "/work/gallery/pay-flow-1.webp", title: "Homepage", width: 1903, height: 962 },
    { src: "/work/gallery/pay-flow-2.webp", title: "Industries served", width: 1908, height: 963 },
    { src: "/work/gallery/pay-flow-3.webp", title: "Payment solutions", width: 1904, height: 962 },
    { src: "/work/gallery/pay-flow-4.webp", title: "Integrations", width: 1906, height: 963 },
  ],
  "resume-uplift": [
    { src: "/work/gallery/resume-uplift-1.webp", title: "Homepage", width: 1904, height: 965 },
    { src: "/work/gallery/resume-uplift-2.webp", title: "Résumé and CV samples", width: 1905, height: 965 },
    { src: "/work/gallery/resume-uplift-3.webp", title: "Core services", width: 1906, height: 955 },
    { src: "/work/gallery/resume-uplift-4.webp", title: "Writing process", width: 1903, height: 967 },
  ],
};
