export const site = {
  name: "Apex Codester",
  legalWordmark: "APEX CODESTER",
  description:
    "Apex Codester designs, engineers, and scales web platforms, Shopify stores, and growth systems for ambitious brands across 8+ countries.",
  email: "info@apexcodester.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/apex-codester" },
    { label: "Instagram", href: "https://www.instagram.com/apexcodester?gwpx=MTN0N2hqcDhyaTJn" },
    { label: "TikTok", href: "https://www.tiktok.com/@apexcodester?_r=1&_t=ZS-96viNIv4JJh" },
    { label: "Facebook", href: "https://www.facebook.com/share/1LcUMCQNv2/" },
  ],
} as const;

export const nav = {
  primary: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work/" },
    { label: "Services", href: "/services/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
  overlay: [
    { label: "Work", href: "/work/" },
    { label: "Services", href: "/services/" },
    { label: "About", href: "/about/" },
    { label: "Process", href: "/process/" },
    { label: "Contact", href: "/contact/" },
  ],
  services: [
    { label: "Web Development", href: "/services/web-development/", note: "Design, WordPress, care" },
    { label: "SEO Management", href: "/services/seo-management/", note: "Pages, technical, local" },
    { label: "Content Writing", href: "/services/content-writing/", note: "Site, product, ads" },
    { label: "E-commerce & Shopify", href: "/services/ecommerce-shopify/", note: "Setup, theme, shop" },
    { label: "Business Solutions", href: "/services/business-solutions/", note: "Registration, sourcing" },
    { label: "Ads Management", href: "/services/ads-management/", note: "Google, Meta, email" },
  ],
  talk: { label: "Let's talk", href: "/contact/" },
  menuOpen: "Open menu",
  menuClose: "Close menu",
} as const;

export const preloaderCopy = {
  wordmark: "APEX CODESTER",
  lines: ["Compiling your experience", "Aligning pixels", "Almost there"],
} as const;

export const hero = {
  eyebrow: "Software & Growth Studio · 5+ Years",
  title: "Websites that work.",
  accent: "Built to grow.",
  sub: "We build websites, Shopify stores and custom software for teams in 8+ countries. Our SEO, content and advertising specialists help customers find you after launch.",
  primaryCta: { label: "Start a project", href: "/contact/" },
  secondaryCta: { label: "View our work" },
  showreelTitle: "Showreel",
  showreelBody:
    "The film is not online yet. Drop the master at the placeholder below.",
  showreelPlaceholder: "[SHOWREEL VIDEO]",
  showreelClose: "Close",
  scroll: "Scroll",
  stats: [
    { value: "[N]+", label: "Projects" },
    { value: "[N]", label: "Countries" },
    { value: "[N]", label: "Years" },
  ],
} as const;

export const missingPage = {
  title: "This page is not on the map.",
  body: "That link is not live yet.",
  cta: { label: "Back home", href: "/" },
} as const;

export const PRELOADER_STORAGE_KEY = "apex-preloader";
