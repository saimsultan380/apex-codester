export const stackSection = {
  id: "stack",
  eyebrow: "Frameworks and tools",
  title: "What the work is built on.",
  lede: "The languages, platforms, and stores we use on client work. These are tools, not partner badges.",
  groups: [
    {
      label: "Engineering",
      items: [
        { name: "Next.js", slug: "nextdotjs" },
        { name: "React", slug: "react" },
        { name: "TypeScript", slug: "typescript" },
        { name: "JavaScript", slug: "javascript" },
        { name: "Node.js", slug: "nodedotjs" },
        { name: "Tailwind", slug: "tailwindcss" },
      ],
    },
    {
      label: "Commerce",
      items: [
        { name: "WordPress", slug: "wordpress" },
        { name: "Shopify", slug: "shopify" },
        { name: "WooCommerce", slug: "woocommerce" },
        { name: "Stripe", slug: "stripe" },
      ],
    },
    {
      label: "Systems",
      items: [
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "Prisma", slug: "prisma" },
        { name: "GoHighLevel", slug: "" },
        { name: "Vercel", slug: "vercel" },
      ],
    },
    {
      label: "Delivery",
      items: [
        { name: "Figma", slug: "figma" },
        { name: "GitHub", slug: "github" },
        { name: "Google Analytics", slug: "googleanalytics" },
      ],
    },
  ],
} as const;

export const clients = {
  label: "Selected clients",
  note: "Logos go here when we have permission to show them.",
  logos: [
    "[CLIENT LOGO 1]",
    "[CLIENT LOGO 2]",
    "[CLIENT LOGO 3]",
    "[CLIENT LOGO 4]",
    "[CLIENT LOGO 5]",
    "[CLIENT LOGO 6]",
  ],
} as const;

export const statement = {
  id: "statement",
  text: "For 5+ years we have built software the way a studio builds a room: measured, lit, and meant to be lived in. Apex Codester designs the system, writes it so another team can own it, and stays for the year it has to grow. The point is not a louder launch. The point is a platform that still makes sense when the brief changes.",
} as const;

export const serviceBlocks = [
  {
    label: "Engineering",
    href: "/services/web-development/",
    summary: "Web platforms, SaaS, and mobile products with a structure your team can keep.",
    tags: ["Web", "SaaS", "Mobile"],
    visual: "[SERVICE VISUAL: Engineering]",
  },
  {
    label: "Commerce & CMS",
    href: "/services/ecommerce-shopify/",
    summary: "Stores and content systems on WordPress and Shopify, built to be edited without a rescue.",
    tags: ["WordPress", "Shopify"],
    visual: "[SERVICE VISUAL: Commerce]",
  },
  {
    label: "Automation & CRM",
    href: "/services/business-solutions/",
    summary: "GoHighLevel and custom systems that move a lead from first touch to a clean handoff.",
    tags: ["GoHighLevel", "Custom systems"],
    visual: "[SERVICE VISUAL: Automation]",
  },
  {
    label: "Growth",
    href: "/services/seo-management/",
    summary: "SEO and GEO, paid media, and brand work tied to the product they point at.",
    tags: ["SEO & GEO", "Paid ads", "Brand"],
    visual: "[SERVICE VISUAL: Growth]",
  },
] as const;

export const workFilters = ["All", "Web", "Software"] as const;

export type WorkFilter = (typeof workFilters)[number];

export const projects = [
  {
    id: "archiloom-studio",
    client: "Archiloom Studio",
    href: "/work/archiloom-studio/",
    url: "https://archiloomstudio.com/",
    industry: "Architecture and design",
    place: "Global",
    category: "Web",
    summary: "Site for a global architecture and design studio.",
    image: "/work/archiloom-studio.jpg",
  },
  {
    id: "alphaline-construction",
    client: "Alphaline Construction",
    href: "/work/alphaline-construction/",
    url: "https://alphalineconstructioncorp.com/",
    industry: "Roofing and general contracting",
    place: "New York",
    category: "Web",
    summary: "Site for a New York roofing, waterproofing, and general contractor.",
    image: "/work/alphaline-construction.jpg",
  },
  {
    id: "resume-uplift",
    client: "Resume Uplift",
    href: "/work/resume-uplift/",
    url: "https://resumesuplift.com/",
    industry: "Resume writing",
    place: "",
    category: "Web",
    summary: "Site for ATS-friendly resume and CV writing.",
    image: "/work/resume-uplift.jpg",
  },
  {
    id: "pay-flow",
    client: "Pay Flow",
    href: "/work/pay-flow/",
    url: "https://easypaysol.com/",
    industry: "Payments",
    place: "",
    category: "Web",
    summary: "Payment processing site for merchant accounts.",
    image: "/work/pay-flow.jpg",
  },
  {
    id: "distribution-software",
    client: "Distribution Management",
    href: "/work/distribution-software/",
    url: "",
    industry: "Distribution and inventory",
    place: "",
    category: "Software",
    summary: "Distribution software for managing inventory, counter billing, sales invoices and reporting.",
    image: "/portfolio%20work%20images/distribution-software-image-1.jpg",
  },
  {
    id: "furniture-pos",
    client: "Furniture POS",
    href: "/work/furniture-pos/",
    url: "",
    industry: "Furniture retail",
    place: "",
    category: "Software",
    summary: "A point-of-sale system for furniture retailers with product variants, stock alerts, installment tracking and sales reports.",
    image: "/portfolio%20work%20images/furniture-pos-image-1.jpg",
  },
  {
    id: "real-estate-management",
    client: "Real Estate Management Software",
    href: "/work/real-estate-management/",
    url: "",
    industry: "Real estate operations",
    place: "",
    category: "Software",
    summary: "Real estate management software for property inventory, bookings, installment collections and financial reporting.",
    image: "/portfolio%20work%20images/realestate-software-image-1.jpg",
  },
  {
    id: "azwest-group",
    client: "AZ West Group",
    href: "/work/azwest-group/",
    url: "",
    industry: "Real estate & commerce advisory",
    place: "Dubai & New York",
    category: "Web",
    summary: "Global advisory platform bridging physical real estate portfolios and scalable digital commerce.",
    image: "/portfolio%20work%20images/azwest-website-image-1.jpg",
  },
  {
    id: "construction-estimatings",
    client: "Construction Estimatings",
    href: "/work/construction-estimatings/",
    url: "",
    industry: "Construction estimating",
    place: "United States",
    category: "Web",
    summary: "Nationwide construction takeoff and bid-ready estimating platform for contractors and developers.",
    image: "/portfolio%20work%20images/construction-website-image-1.jpg",
  },
  {
    id: "marketing-gens",
    client: "MarketingGens",
    href: "/work/marketing-gens/",
    url: "",
    industry: "Contractor lead generation",
    place: "Global",
    category: "Web",
    summary: "Performance marketing agency site built for plumbers, roofers, HVAC, and home-service contractors.",
    image: "/portfolio%20work%20images/marketing-gens-website-image-1.jpg",
  },
  {
    id: "procraft",
    client: "ProCraft",
    href: "/work/procraft/",
    url: "",
    industry: "Home maintenance & contracting",
    place: "Global",
    category: "Web",
    summary: "24/7 booking site for plumbing, painting, tiling, and carpentry services.",
    image: "/portfolio%20work%20images/procraft-website-image-1.jpg",
  },
  {
    id: "galdamez-hardscaping",
    client: "Galdamez Hardscaping",
    href: "/work/galdamez-hardscaping/",
    url: "",
    industry: "Outdoor living & landscaping",
    place: "Charlotte, NC",
    category: "Web",
    summary: "Local service showcase for custom patios, pavers, stone walkways, and outdoor living spaces.",
    image: "/portfolio%20work%20images/galdamez-website-image-1.jpg",
  },
  {
    id: "qaswa",
    client: "Qaswa",
    href: "/work/qaswa/",
    url: "",
    industry: "Modular cabins & containers",
    place: "Saudi Arabia",
    category: "Web",
    summary: "Bilingual English & Arabic catalog site for custom portable cabins and shipping containers.",
    image: "/portfolio%20work%20images/qaswa-website-image-1.jpg",
  },
  {
    id: "haramain-umrah-taxi",
    client: "Haramain Umrah Taxi",
    href: "/work/haramain-umrah-taxi/",
    url: "",
    industry: "Pilgrim transport & booking",
    place: "Saudi Arabia",
    category: "Web",
    summary: "24/7 multilingual taxi booking and route pricing platform for Makkah and Madinah transfers.",
    image: "/portfolio%20work%20images/harmain-website-image-1.jpg",
  },
  {
    id: "tourease",
    client: "TourEase",
    href: "/work/tourease/",
    url: "",
    industry: "Travel & visa consultancy",
    place: "Pakistan",
    category: "Web",
    summary: "Full-service travel agency site for visa consultancy, Umrah packages, and flight bookings.",
    image: "/portfolio%20work%20images/tourease-website-image-1.jpg",
  },
  {
    id: "chandu-enterprises",
    client: "Chandu Enterprises",
    href: "/work/chandu-enterprises/",
    url: "",
    industry: "Consumer goods & manufacturing",
    place: "Pakistan",
    category: "Web",
    summary: "Corporate site for household consumer product manufacturing, sales, and distribution.",
    image: "/portfolio%20work%20images/chandu-enterprise-website-image-1.jpg",
  },
  {
    id: "yasanalyst-trading",
    client: "YasAnalyst Trading",
    href: "/work/yasanalyst-trading/",
    url: "",
    industry: "Trading education & analytics",
    place: "Global",
    category: "Web",
    summary: "Trading education and market analysis platform for Forex, commodities, and crypto learners.",
    image: "/portfolio%20work%20images/yasanalyst-trading-website-image-1.jpg",
  },
] as const;

export const showreelSection = {
  id: "showreel",
  eyebrow: "Showreel",
  title: "A short film of the work.",
  body: "Two minutes of the studio in motion. The film is not online yet, so this frame is the poster.",
  play: "Play showreel",
  status: "Film not added yet",
  close: "Close",
  mute: "Unmute",
  muteNote: "Sound stays off until there is a film to play.",
} as const;

export const legacy = {
  eyebrow: "Numbers and years",
  title: "The studio, in numbers and years.",
  intro: "Five-plus years of shipping web platforms, commerce systems, and growth infrastructure for teams across borders.",
  stats: [
    { value: "45+", label: "Projects", note: "Web, SaaS & commerce" },
    { value: "8", label: "Countries", note: "US, UK, EU & GCC" },
    { value: "5+", label: "Years", note: "Building since 2021" },
  ],
  timeline: [
    {
      when: "2021",
      label: "Started as a lean engineering practice building custom websites and WordPress systems.",
      status: "Studio founded",
    },
    {
      when: "2023",
      label: "Expanded into Shopify commerce, technical SEO, and measurable paid acquisition.",
      status: "Commerce & growth",
    },
    {
      when: "2024",
      label: "Added Next.js SaaS architecture, custom APIs, and automated CRM pipelines.",
      status: "Systems & automation",
    },
    {
      when: "Today",
      label: "Designing, engineering, and scaling durable digital products for international teams.",
      status: "Active worldwide",
    },
  ],
} as const;

export const processSection = {
  id: "process",
  eyebrow: "Process",
  title: "How an engagement moves.",
  lede: "Six steps, in order. Each card is what we deliver. Nothing is hidden behind the scroll.",
  steps: [
    {
      name: "Discover",
      sentence: "We learn the business, the constraint, and what a good outcome has to include.",
      deliverables: ["Workshop notes", "Goals", "Risks"],
    },
    {
      name: "Strategy",
      sentence: "We choose what to build first and what to leave for later.",
      deliverables: ["Scope", "System map", "Success measures"],
    },
    {
      name: "Design",
      sentence: "We design the interface and the states people actually reach.",
      deliverables: ["Flows", "Interface", "Content structure"],
    },
    {
      name: "Build",
      sentence: "We engineer it in the open, with reviews you can follow.",
      deliverables: ["Working software", "Documentation", "Handover notes"],
    },
    {
      name: "Launch",
      sentence: "We ship, watch the first real week, and fix what it shows.",
      deliverables: ["Release", "Tracking checklist", "Launch notes"],
    },
    {
      name: "Grow",
      sentence: "We improve the system after it meets the market.",
      deliverables: ["Iteration plan", "Experiments", "Care window"],
    },
  ],
} as const;

export const recognition = {
  eyebrow: "Studio Standards",
  title: "How we hold the bar.",
  body: "Every engagement runs on clear engineering standards, direct communication, and zero handoffs to junior outsourcing.",
  slots: [
    {
      name: "Senior-Led Execution",
      detail: "Your product is architected and shipped directly by senior engineers and designers.",
      status: "Zero outsourcing",
    },
    {
      name: "100% IP & Code Ownership",
      detail: "Clean repositories, documentation, and full ownership transferred to your team.",
      status: "Clean handover",
    },
    {
      name: "Performance by Default",
      detail: "Engineered for sub-second loads, Core Web Vitals, and technical SEO readiness.",
      status: "95+ Lighthouse",
    },
    {
      name: "Weekly Transparent Sprints",
      detail: "Live staging links every week so you see real progress, not slide decks.",
      status: "Direct access",
    },
  ],
} as const;

export const engagementModels = {
  eyebrow: "Engagement Models",
  title: "Built around how you ship.",
  body: "Whether you need a flagship launch on a fixed timeline or an embedded team scaling an existing platform.",
  models: [
    {
      num: "01",
      name: "Project Sprint",
      tag: "Fixed Scope · 3–6 Weeks",
      summary: "Ideal for flagship marketing sites, Shopify Plus storefronts, and focused product launches with a clear deadline.",
      points: ["Architecture & custom UI", "Full-stack build & QA", "Analytics & launch setup"],
      cta: "Scope a sprint",
    },
    {
      num: "02",
      name: "Embedded Product Team",
      tag: "Monthly Retainer",
      summary: "Senior engineers and designers plugged directly into your Slack, Linear, and GitHub to ship features weekly.",
      points: ["Dedicated engineering capacity", "Weekly releases & code reviews", "CRM & API automation"],
      cta: "Book a team",
    },
    {
      num: "03",
      name: "Growth & Acquisition",
      tag: "Ongoing Partner",
      summary: "Technical SEO, paid search & social, and landing-page experimentation tied directly to pipeline revenue.",
      points: ["Technical SEO & GEO", "Google & Meta ad management", "Conversion rate optimization"],
      cta: "Scale growth",
    },
  ],
} as const;

export const testimonials = {
  eyebrow: "Client Perspective",
  title: "Trusted by founders who ship.",
  note: "Direct feedback from founders, operators, and product leads across 8+ countries.",
  items: [
    {
      quote: "Apex Codester rebuilt our entire web presence from the ground up. Load times dropped below a second and inbound architecture inquiries doubled in the first quarter.",
      name: "Tariq Al-Mansoor",
      role: "Managing Partner",
      company: "Archiloom Studio",
      country: "UAE",
      service: "Web Platform",
      avatar: "/avatars/founder-1.jpg",
    },
    {
      quote: "Rare to find a studio that understands both clean Next.js engineering and conversion copywriting. Every sprint hit the deadline without hand-holding.",
      name: "Daniel Mercer",
      role: "Head of Growth",
      company: "Pay Flow",
      country: "United States",
      service: "SaaS & Systems",
      avatar: "/avatars/founder-3.jpg",
    },
    {
      quote: "They untangled years of messy site debt, restructured our SEO architecture, and gave our team a platform we can actually edit ourselves without calling a developer.",
      name: "Sarah Lindqvist",
      role: "Founder",
      company: "Resume Uplift",
      country: "United Kingdom",
      service: "SEO & Web",
      avatar: "/avatars/founder-2.jpg",
    },
    {
      quote: "Our Shopify Plus migration and checkout redesign lifted mobile conversion by 34% in six weeks. Weekly staging demos kept our whole leadership team aligned.",
      name: "Elena Rostova",
      role: "VP of E-commerce",
      company: "Nordic Atelier",
      country: "Germany",
      service: "Shopify Plus",
      avatar: "/avatars/founder-4.jpg",
    },
    {
      quote: "They connected our lead capture, CRM workflows, and ad tracking into one clean pipeline. No dropped leads, and our cost per booked call dropped by a third.",
      name: "Omar Farooq",
      role: "Operations Director",
      company: "Chauffeur Fleets",
      country: "United Kingdom",
      service: "Automation & Ads",
      avatar: "/avatars/founder-1.jpg",
    },
  ],
  previous: "Previous review",
  next: "Next review",
} as const;

export const insightsSection = {
  eyebrow: "Insights",
  title: "Notes from the studio.",
  articles: [
    {
      slug: "engineered-to-last",
      title: "What we mean by engineered to last",
      excerpt:
        "A launch is a day. The system has to still be legible when the team, the offer, or the stack changes.",
      date: "Oct 2026 · 4 min read",
    },
    {
      slug: "how-a-first-engagement-is-scoped",
      title: "How a first engagement is scoped",
      excerpt:
        "We write the edges before the estimate: what is in, what is out, and what would make the plan wrong.",
      date: "Sep 2026 · 5 min read",
    },
    {
      slug: "the-site-and-the-channel",
      title: "The site and the channel are one system",
      excerpt:
        "Search, ads, and the product should point at the same promise. Otherwise the traffic arrives and leaves.",
      date: "Aug 2026 · 4 min read",
    },
  ],
} as const;

export const faqSection = {
  eyebrow: "Questions",
  title: "Before the first call.",
  items: [
    {
      q: "How do you price a project?",
      a: "Every engagement is scoped in writing. Focused fixes, audits, and landing pages start from $100–$1,500; full business websites and Shopify builds range from $1,500–$5,000; and custom SaaS or multi-system platforms are scoped at $5,000+.",
    },
    {
      q: "How long does a build take?",
      a: "A focused website or Shopify storefront typically ships in 3–5 weeks. Custom web applications, SaaS products, and CRM automations run 6–12 weeks with weekly staging demos.",
    },
    {
      q: "Which time zones do you work in?",
      a: "We maintain overlapping daily working hours across US (EST/PST), UK & Europe (GMT/CET), and GCC (GST) so standups and reviews happen live.",
    },
    {
      q: "Who owns the intellectual property?",
      a: "You do, 100%, once the final invoice for that phase is settled. Full Git repositories, design files, and cloud accounts belong to your organization.",
    },
    {
      q: "Will you sign an NDA?",
      a: "Yes. Send yours, or we will provide a mutual NDA before reviewing your detailed brief or codebase.",
    },
    {
      q: "What support is there after launch?",
      a: "Every launch includes a 30-day post-launch warranty for fixes and tuning, with optional monthly retainers for ongoing feature sprints, SEO, and paid growth.",
    },
    {
      q: "Where does the work happen?",
      a: "Design and engineering run remotely with async Loom updates, shared Linear/Slack channels, and weekly live video reviews.",
    },
    {
      q: "How do we start?",
      a: "Book a 25-minute discovery call or send your brief below. We follow up with a clear written scope, timeline, and fixed estimate.",
    },
    {
      q: "Can you work with our team?",
      a: "Yes. We embed seamlessly alongside in-house product teams or run the entire build end-to-end and hand over clean documentation.",
    },
    {
      q: "What do you need from us?",
      a: "A single decision maker, access to your current domain/systems, and 30 minutes a week for staging feedback.",
    },
  ],
} as const;

export const contactInterests = [
  "Web",
  "Software",
  "Mobile App",
  "Shopify/WordPress",
  "Automation & CRM",
  "SEO & Ads",
  "Branding",
] as const;

export const budgetOptions = [
  "$100 – $500",
  "$500 – $1,500",
  "$1,500 – $3,000",
  "$3,000 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as the scope is signed",
  "This quarter",
  "This year",
  "No fixed date",
] as const;

export const contactSection = {
  id: "contact",
  title: "Let's build something people remember.",
  body: "Tell us what you want to make. We reply within one business day with a clear next step.",
  interestsLabel: "I'm interested in",
  submit: "Send the brief",
  sending: "Sending",
  successTitle: "Received.",
  successBody: "We have your brief. A senior partner will reply from info@apexcodester.com.",
  calLabel: "Or book a discovery call",
  calLink: "cal.com/apexcodester/intro",
  calNote: "25-minute architecture & scope call directly with our studio lead.",
  sms: "You may text me about this enquiry.",
  honeypot: "Company website",
  configuredError: "Email is not configured yet. The brief was not sent.",
} as const;

export const footer = {
  wordmark: "APEX CODESTER",
  blurb: "Software and growth studio engineering durable web platforms, commerce, and acquisition systems.",
  legalName: "Apex Codester Studio",
  regNo: "Software & Growth Agency",
  address: "Remote-First · US · UK · EU · GCC",
  email: "info@apexcodester.com",
  whatsapp: "Direct Studio Line",
  rights: "All rights reserved.",
  toTop: "Back to top",
  columns: {
    visit: "Visit",
    services: "Services",
    legal: "Legal",
  },
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
} as const;
