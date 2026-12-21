ROLE
You are a world-class creative developer and art director (Awwwards-level). Build a from-scratch, award-style agency website for APEX CODESTER, a software and growth studio, targeting international clients (US, UK, EU, GCC, Australia). Reference for FEEL and STRUCTURE only: mdx.so. Do NOT copy MDX's copy, assets, code, logo or layout one-to-one. Create an original identity with the same level of polish. Visitors must think "this studio can build anything" within 5 seconds, then find proof and an easy way to book. Never invent clients, awards, stats or testimonials: use [PLACEHOLDERS] and list them in CONTENT_TODO.md.

TECH STACK

- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger for scroll storytelling, Lenis for smooth scroll, Framer Motion for UI transitions
- React Three Fiber + drei for ONE hero 3D element (particle sphere or abstract orb reacting to cursor)
- next/image, next/font (variable fonts), Lucide icons, React Hook Form + Zod, Resend, Cal.com embed
- Content in typed files (/content/\*.ts) or MDX. No hardcoded copy in components.

DESIGN LANGUAGE

- Dark-first, cinematic, confident, editorial. Huge typography, generous negative space, tight grid, premium restraint.
- Colour tokens (CSS variables + Tailwind theme):
  bg #07080B, surface-1 #0E1016, surface-2 #151822, border rgba(255,255,255,.08)
  text #F4F5F7, muted #8A8F9C
  accent #6D5EF8 (primary), accent-data #3DE0C2 (metrics/live states only)
  Use accent sparingly: CTAs, active states, small highlights, and a soft blurred ambient glow behind hero/CTA sections (blurred radial orbs, low opacity, slow drift). Everything else stays neutral. Provide an optional light theme using the same tokens inverted.
- Typography: display font with character (e.g. Clash Display / Satoshi / General Sans / Instrument Serif for accents) + Inter or Geist for body. Fluid clamp() scale. Hero H1 at 8-12vw on desktop, tight leading (0.95), tight tracking.
- Surfaces: 1px hairline borders, subtle inner highlights, minimal shadow. No 3D clipart icons, no stock illustrations, no emoji. Line icons only.
- Imagery: device mockups and real project screenshots on dark backdrops. Generate abstract grain/noise overlay (very subtle).
- Buttons: pill-shaped, magnetic hover on desktop, arrow-slide micro-interaction. Primary = accent fill, secondary = outline.
- Custom cursor on desktop (small dot + ring that grows over links/projects, shows "View" over project cards). Disabled on touch.

MOTION PRINCIPLES

- Choreographed, purposeful, 60fps. Ease: cubic-bezier(.22,1,.36,1). Durations 400-900ms.
- Split-text reveal on headlines (line by line, masked), staggered fades on cards, image clip-path reveals, number counters, marquee logos, section-to-section pinned transitions.
- Respect prefers-reduced-motion (disable pin/parallax/3D motion, keep simple fades).
- Preloader: runs once per session, max 1.6s, brand wordmark + rotating microcopy ("Compiling your experience", "Aligning pixels", "Almost there"). It must NOT delay LCP or hide SEO content: server-render everything, preloader is an overlay only.

PAGES
/ (home), /services + /services/[slug], /work + /work/[slug], /about, /process, /insights + /insights/[slug], /contact, /careers, /privacy, /terms, /cookies, /404

NAVIGATION

- Minimal top bar: wordmark left, "Work / Services / About" center, "Let's talk" pill right.
- Full-screen menu overlay on mobile and a secondary overlay on desktop with large links, services list, email, socials (blur backdrop, staggered link reveal).
- Sticky condensed nav on scroll, hide on scroll down / show on scroll up.

HOME PAGE SECTIONS

1. HERO: eyebrow "Software & Growth Studio · Since [YEAR]". H1 draft: "Engineered to last." Second line (accent or muted): "Built to grow." Sub: "Apex Codester designs, builds and scales web platforms, apps and automation for brands in [N] countries." CTAs: "Let's talk" + "Watch showreel". 3D particle sphere (R3F) behind/right of text reacting to cursor, blurred accent glow, grain overlay. Bottom row: scroll indicator + 3 trust stats ([N]+ projects, [N] countries, [N] years).
2. LOGO MARQUEE: [CLIENT LOGOS] grayscale, infinite, pauses on hover.
3. STATEMENT: oversized paragraph that highlights words as you scroll (scroll-linked opacity) about the studio's philosophy and legacy since [YEAR].
4. SERVICES (4 pillars, large interactive rows/cards): Engineering (web, SaaS, mobile), Commerce & CMS (WordPress, Shopify), Automation & CRM (GoHighLevel, custom systems), Growth (SEO & GEO, paid ads, brand). On hover: preview image/visual swaps, capability tags appear. Each links to its service page.
5. SELECTED WORK: stacked sticky cards or horizontal-scroll showcase. Each project: big visual, client, industry, services, year, 2 key metrics, "View case study". Category filter chips (All / Web / Software / App / Growth). Minimum 6 projects with real [CASE STUDY DATA].
6. SHOWREEL: autoplay-muted looping preview that opens a fullscreen lightbox with sound (Mute/Unmute control). Use [SHOWREEL VIDEO], poster fallback.
7. NUMBERS + LEGACY TIMELINE: counters plus a vertical or horizontal timeline [YEAR founded -> milestones -> today].
8. PROCESS: Discover -> Strategy -> Design -> Build -> Launch -> Grow, pinned scroll sequence with a progress line, one sentence + deliverables each.
9. RECOGNITION: [AWARDS / CLUTCH / GOOGLE REVIEWS / PARTNER BADGES] in real form only. If none exist yet, show review platforms and partnerships (Shopify, GoHighLevel, Google Partner) only if verified.
10. TESTIMONIALS: large-quote slider with name, role, company, country, logo.
11. INSIGHTS: 3 latest articles.
12. FAQ: 8-10 real Q&As (pricing ranges, timelines, time zones, IP ownership, NDA, support), FAQPage schema.
13. CONTACT CTA: giant headline "Let's build something people remember." Form with service chips ("I'm interested in": Web, Software, Mobile App, Shopify/WordPress, Automation & CRM, SEO & Ads, Branding), budget range, timeline, message, optional SMS consent line, plus Cal.com booking. Success state animates. Spam protection + email via Resend + webhook to CRM.
14. FOOTER: huge outlined APEX CODESTER wordmark, nav, services, legal entity [LEGAL NAME / REG NO / ADDRESS], email, WhatsApp, social links (real URLs), policy pages, scroll-to-top.

CONTENT RULES

- Voice: confident, specific, human. Short sentences. Outcome-led. Banned: "dominate", "powerhouse", "affordable", "cutting-edge", "one roof", "best in the world".
- Write final copy for every section. No lorem ipsum.
- Case study template: Client, industry, country, services, timeline, Challenge, Approach, Solution, Results (real metrics), stack, quote, 5-8 screenshots/mockups.

PERFORMANCE GUARDRAILS (non-negotiable)

- Lighthouse 90+ mobile, LCP < 2.5s, CLS < 0.05, INP < 200ms despite heavy visuals.
- Lazy-load the R3F scene after first paint; cap devicePixelRatio at 1.5; reduce particle count on mobile; static poster image fallback on low-power devices or if WebGL is unavailable.
- Self-host fonts, AVIF/WebP, video compressed and loaded on interaction, no layout shift from marquees or counters.
- Animations only on transform/opacity. Kill scroll triggers on unmount.

SEO & ACCESSIBILITY

- Unique title/description per page, canonical, OG/Twitter images via next/og (absolute https URLs, NEVER localhost), sitemap.xml, robots.txt, llms.txt.
- JSON-LD: Organization (sameAs), WebSite, Service, BreadcrumbList, FAQPage, Article.
- Semantic HTML, one H1 per page, keyboard navigable, visible focus rings, WCAG 2.2 AA contrast, aria on menu/accordion, skip link.
- GA4, Search Console, event tracking on CTAs/forms/bookings, GDPR cookie consent, real privacy/terms/cookie pages.

DELIVERY ORDER (stop and wait for my approval between phases)
Phase 1: project setup, design tokens, typography, global layout, nav + menu overlay, preloader, hero with 3D element. Show it.
Phase 2: remaining home sections.
Phase 3: services pages, work pages, about, process, contact.
Phase 4: insights, SEO, schema, analytics, performance pass, accessibility pass.
Also deliver: CONTENT_TODO.md listing every placeholder, README with run/deploy steps.
