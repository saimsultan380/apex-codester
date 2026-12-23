export const servicesPage = {
  eyebrow: "Services",
  title: "Digital services",
  titleAccent: "for your next project.",
  lede: "Explore website design and development, SEO, copywriting, Shopify, business setup and advertising. Explore examples, compare approaches and see what each engagement includes.",
} as const;

export const services = [
  {
    slug: "web-development",
    label: "Web Development",
    summary: "Design and build a website your team can update, from the first prototype through migration and ongoing care.",
    body: "We design and build websites in Next.js, React and WordPress. Bring us a new offer, a difficult migration or a site your team has outgrown.",
    logos: [
      { name: "Next.js", src: "/tech/nextjs-white.svg" },
      { name: "React", src: "/tech/react.svg" },
      { name: "TypeScript", src: "/tech/typescript.svg" },
      { name: "Tailwind CSS", src: "/tech/tailwind.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
    deliverables: [
      "Custom Figma-to-code UI architecture",
      "Responsive mobile, tablet & desktop QA",
      "Technical SEO & schema markup baked in",
      "Clean Git repo & team editing documentation",
    ],
    idealFor: [
      "B2B & SaaS companies replacing slow legacy websites",
      "Service businesses needing authority & lead generation",
      "Teams wanting a WordPress or headless CMS they can edit themselves",
    ],
    faqs: [
      {
        q: "Do you build custom or use pre-made themes?",
        a: "Custom. Every layout is designed and coded around your offer and brand, whether on Next.js or custom WordPress.",
      },
      {
        q: "Will our team be able to edit pages after launch?",
        a: "Yes. We structure content fields cleanly and record walkthroughs so your team can update copy, cases, and pages without a developer.",
      },
      {
        q: "How fast does a typical web build ship?",
        a: "Allow 3–5 weeks for a focused marketing site or 6–10 weeks for a larger platform. We confirm the schedule after reviewing content and integrations.",
      },
    ],
    items: [
      { slug: "custom-website-design", label: "Custom Website Design", summary: "A layout drawn for this business, not a theme with the logo swapped." },
      { slug: "wordpress-development", label: "WordPress Development", summary: "WordPress set up as a content system the team can edit." },
      { slug: "responsive-web-design", label: "Responsive Web Design", summary: "The same site, composed for phone, tablet, and desktop." },
      { slug: "website-redesign", label: "Website Redesign", summary: "A rebuild of a site that no longer matches the business." },
      { slug: "website-maintenance", label: "Website Maintenance", summary: "Updates, fixes, and care after the site is live." },
    ],
  },
  {
    slug: "seo-management",
    label: "SEO Management",
    summary: "Find out why priority pages are hard to discover and turn search data into a plan for qualified enquiries.",
    body: "We investigate how search engines reach your site, what your customers search for and which pages turn visits into enquiries. You get a prioritized plan and help implementing it.",
    logos: [
      { name: "Google Analytics", src: "/tech/googleanalytics.svg" },
      { name: "Next.js", src: "/tech/nextjs-white.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
    deliverables: [
      "Full technical crawl, indexation & speed audit",
      "Page-by-page keyword & schema architecture",
      "Local SEO & Google Business Profile optimization",
      "Monthly ranking, traffic & conversion reporting",
    ],
    idealFor: [
      "Businesses tired of paying for clicks with zero organic pipeline",
      "Multi-location service brands targeting local search intent",
      "Sites suffering from indexation or Core Web Vitals drops",
    ],
    faqs: [
      {
        q: "How soon do SEO results show up?",
        a: "We check technical fixes after deployment and monitor indexing, impressions and qualified visits over time. The pace depends on competition and the state of the site.",
      },
      {
        q: "Do you handle both technical fixes and content?",
        a: "Yes. We fix the underlying code, metadata, and internal linking while optimizing or writing the target landing pages.",
      },
      {
        q: "How do you report progress?",
        a: "Every month you receive a clear breakdown of rankings, organic traffic, top-performing pages, and next month's priorities.",
      },
    ],
    items: [
      { slug: "on-page-seo", label: "On-Page SEO", summary: "Titles, structure, and copy on the pages that should rank." },
      { slug: "technical-seo", label: "Technical SEO", summary: "The crawl, speed, and index issues under the pages." },
      { slug: "local-seo", label: "Local SEO", summary: "The local profile and the pages for a city or service area." },
      { slug: "keyword-research", label: "Keyword Research", summary: "The phrases worth writing for, and the ones to leave." },
      { slug: "link-building", label: "Link Building", summary: "References from relevant sites, earned and recorded." },
      { slug: "seo-audit-strategy", label: "SEO Audit & Strategy", summary: "A written read of the site and the order of work." },
      { slug: "monthly-seo-reports", label: "Monthly SEO Reports", summary: "A monthly note on what moved and what is next." },
    ],
  },
  {
    slug: "content-writing",
    label: "Content Writing",
    summary: "Turn product knowledge and customer questions into useful pages, articles and campaigns.",
    body: "We interview your specialists, review customer questions and write copy for websites, product catalogs, articles and ads. Each draft includes the evidence a buyer needs to take the next step.",
    logos: [
      { name: "WordPress", src: "/tech/wordpress.svg" },
      { name: "Shopify", src: "/tech/shopify.svg" },
      { name: "Custom", src: "/tech/custom.svg" },
    ],
    deliverables: [
      "Homepage, services & about page messaging frameworks",
      "Search-optimized long-form articles & guides",
      "High-converting e-commerce product descriptions",
      "Ad copy variations matched to landing pages",
    ],
    idealFor: [
      "Founders who know their product deeply but struggle to explain it simply",
      "E-commerce catalogs with generic manufacturer descriptions",
      "B2B brands launching new services or paid campaigns",
    ],
    faqs: [
      {
        q: "How do you learn our brand voice?",
        a: "We start with a focused discovery call and audit your existing materials, competitors, and customer objections before writing a word.",
      },
      {
        q: "Is the content written for humans or search engines?",
        a: "Humans first, structured cleanly for search. Clear headlines, scannable proof, and natural keyword placement.",
      },
      {
        q: "Do you include revisions?",
        a: "Yes — every deliverable includes structured review rounds to dial in tone and technical accuracy.",
      },
    ],
    items: [
      { slug: "blog-writing", label: "Blog Writing", summary: "Articles that answer a real search and point at the offer." },
      { slug: "website-copywriting", label: "Website Copywriting", summary: "Page copy for the homepage, services, and about." },
      { slug: "product-descriptions", label: "Product Descriptions", summary: "Clear product lines for a catalogue or a store." },
      { slug: "ad-copywriting", label: "Ad Copywriting", summary: "Short lines for ads that match the page they open." },
    ],
  },
  {
    slug: "ecommerce-shopify",
    label: "E-commerce & Shopify",
    summary: "Launch a Shopify store, tailor the theme and keep collections ready for each new campaign.",
    body: "We build and manage Shopify stores around how customers compare products, choose variants and check out. Our work covers catalog setup, theme development and ongoing merchandising.",
    logos: [
      { name: "Shopify", src: "/tech/shopify.svg" },
      { name: "Stripe", src: "/tech/stripe.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
    deliverables: [
      "Complete Shopify store setup, taxes, shipping & payments",
      "Custom Liquid theme sections tailored to your brand",
      "Collection, PDP & cart upsell conversion optimization",
      "Ongoing catalog, app & campaign management",
    ],
    idealFor: [
      "D2C brands launching on Shopify or migrating off WooCommerce",
      "Stores stuck on generic themes with low mobile conversion",
      "Growing catalogs needing reliable ongoing store management",
    ],
    faqs: [
      {
        q: "Can you migrate our products and customers from WooCommerce?",
        a: "Yes. We migrate products, variants, customer records, and URL redirects and check priority landing pages after the switch.",
      },
      {
        q: "Do you customize existing Shopify themes or build custom sections?",
        a: "Both. We can tailor OS 2.0 themes with custom Liquid sections or build bespoke storefronts with zero app bloat.",
      },
      {
        q: "Can you also manage our store after launch?",
        a: "Yes — we offer ongoing store management covering product drops, landing pages, speed checks, and marketing campaigns.",
      },
    ],
    items: [
      { slug: "shopify-store-setup", label: "Shopify Store Setup", summary: "A new store: products, payments, shipping, and pages." },
      { slug: "shopify-theme-customisation", label: "Shopify Theme Customisation", summary: "The theme adjusted to the brand, not left as the demo." },
      { slug: "shopify-store-management", label: "Shopify Store Management", summary: "Ongoing care of products, pages, and the live shop." },
      { slug: "ecommerce-marketing", label: "E-commerce Marketing", summary: "Campaigns and pages that send people to the right product." },
    ],
  },
  {
    slug: "business-solutions",
    label: "Business Solutions",
    summary: "Coordinate company setup and select software that fits the way your team works.",
    body: "We coordinate registration paperwork with your advisers and help your team choose and connect software. Start with a document checklist or a comparison of tools against your actual workflow.",
    logos: [
      { name: "Supabase", src: "/tech/supabase.svg" },
      { name: "Firebase", src: "/tech/firebase.svg" },
      { name: "Node.js", src: "/tech/nodejs.svg" },
      { name: "Vercel", src: "/tech/vercel-white.svg" },
    ],
    deliverables: [
      "Step-by-step company registration guidance & readiness",
      "Vendor & SaaS stack evaluation with cost comparison",
      "CRM, database & internal workflow integration",
      "Handover playbooks & team onboarding",
    ],
    idealFor: [
      "New founders setting up company structure and digital infrastructure",
      "Growing teams overpaying for overlapping SaaS subscriptions",
      "Businesses connecting lead capture, CRM, and billing systems",
    ],
    faqs: [
      {
        q: "How do you help with technology sourcing?",
        a: "We audit your workflows, recommend the exact tools or custom builds that fit your budget, and handle the technical setup.",
      },
      {
        q: "Can you integrate our CRM with our website and ads?",
        a: "Yes — we connect forms, webhooks, calendars, and CRM pipelines so every lead is tracked automatically.",
      },
      {
        q: "Is company registration support available for international founders?",
        a: "We guide founders through the preparation steps, documentation checklists, and digital setup alongside formal filings.",
      },
    ],
    items: [
      { slug: "company-registration-support", label: "Company Registration Support", summary: "Guidance through the steps of registering the company." },
      { slug: "technology-sourcing", label: "Technology Sourcing", summary: "Finding the tool or vendor that fits the job." },
    ],
  },
  {
    slug: "ads-management",
    label: "Ads Management",
    summary: "Plan and test campaigns on Google and social platforms, then follow up with relevant email.",
    body: "We manage Google Ads, paid social and email campaigns. We connect each offer to a relevant landing page and compare spend with the enquiries or orders your team receives.",
    logos: [
      { name: "Google Ads", src: "/tech/googleads.svg" },
      { name: "Meta", src: "/tech/meta.svg" },
      { name: "Google Analytics", src: "/tech/googleanalytics.svg" },
    ],
    deliverables: [
      "Google Search, Shopping & Performance Max campaigns",
      "Meta (Facebook & Instagram) creative testing & retargeting",
      "GA4, pixel & server-side conversion tracking setup",
      "Lifecycle email flows & campaign management",
    ],
    idealFor: [
      "Brands burning ad spend on generic homepages instead of tailored offers",
      "Service businesses wanting predictable, qualified inbound leads",
      "E-commerce stores scaling Meta & Google Shopping ROAS",
    ],
    faqs: [
      {
        q: "Do we own our ad accounts and data?",
        a: "Always. All campaigns run inside your own Google Ads and Meta Business Manager accounts with full transparency.",
      },
      {
        q: "Do you also build the landing pages for ads?",
        a: "Yes — because we are a web engineering and growth studio, we align the landing page directly with the ad promise.",
      },
      {
        q: "How often do you optimize campaigns?",
        a: "We monitor pacing and search terms weekly, pause wasted spend, and test fresh creative angles every cycle.",
      },
    ],
    items: [
      { slug: "google-ads-management", label: "Google Ads Management", summary: "Search and display campaigns on Google, watched and adjusted." },
      { slug: "meta-ads-management", label: "Meta Ads Management", summary: "Campaigns on Facebook and Instagram." },
      { slug: "social-media-advertising", label: "Social Media Advertising", summary: "Paid social beyond a single network, against one offer." },
      { slug: "email-marketing", label: "Email Marketing", summary: "Email that follows a visit or a purchase, written and sent." },
    ],
  },
] as const;

export type ServiceGroup = (typeof services)[number];
export type ServiceItem = ServiceGroup["items"][number];

export const getServiceGroup = (slug: string) =>
  services.find((service) => service.slug === slug);

export const getServiceItem = (slug: string) => {
  for (const group of services) {
    const item = group.items.find((entry) => entry.slug === slug);
    if (item) return { group, item };
  }
  return undefined;
};

export const allServiceSlugs = () =>
  services.flatMap((service) => [service.slug, ...service.items.map((item) => item.slug)]);
