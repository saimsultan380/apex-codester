export const aboutPage = {
  eyebrow: "About Apex Codester",
  title: "A studio built",
  accent: "around the work.",
  lede: "We design websites, build software and Shopify stores, and help businesses reach customers through search, content, and advertising.",
  story:
    "Apex Codester started as a development practice. As projects grew, the work expanded to the decisions around the build: how people find the site, what they need from it, and how the client team will run it after launch.",
  principles: [
    {
      title: "Agree on what success looks like",
      body: "We identify the customer tasks and business goals the project needs to support. The proposal spells out what we’ll deliver and who needs to approve it.",
    },
    {
      title: "Make it easy to take ownership",
      body: "We plan who will edit the site and maintain it. At handover, we review the agreed files, documentation, and account access with your team.",
    },
    {
      title: "Connect the site to acquisition",
      body: "We look at how people arrive from search, ads, or referrals. Each important page should answer the question that brought them there and give them a clear next step.",
    },
  ],
} as const;

export const processPage = {
  eyebrow: "Our process",
  title: "From first brief",
  accent: "to launch and beyond.",
  lede: "See how Apex Codester plans, designs, builds, and launches digital projects. Know what your team reviews, what we deliver, and how we hand over the work.",
  stages: {
    Discover: {
      description: "We review your current site or product, who uses it, and where people get stuck. For an existing site, we look at key pages, tools, and available data.",
      review: "Share your priorities, constraints, and examples of what’s working today.",
    },
    Strategy: {
      description: "We turn the brief into a written scope with milestones, responsibilities, and criteria for success. We flag content and integration dependencies early.",
      review: "Approve what ships first, what can wait, and who signs off on each milestone.",
    },
    Design: {
      description: "We map key journeys and prototype the layouts or workflows in scope. We review how the design holds up on mobile and with real content.",
      review: "Try the prototype, confirm the content direction, and agree on changes before build.",
    },
    Build: {
      description: "We implement the agreed work on staging and test the main flows, such as forms, checkout, publishing, or third-party integrations.",
      review: "Try representative tasks on staging and tell us where the result misses the brief.",
    },
    Launch: {
      description: "We agree on a release window and check the live site against the launch list. For migrations, that can include redirects, crawl settings, and analytics.",
      review: "Confirm the release and who can authorize a rollback if the critical checks fail.",
    },
    Grow: {
      description: "We hand over the agreed files, documentation, and access. If ongoing support is in scope, we review live data and prioritize the next changes.",
      review: "Confirm who owns day-to-day changes and which improvements should come next.",
    },
  },
} as const;

export const contactPage = {
  eyebrow: "Contact",
  title: "Let’s talk about your next project.",
  lede: "Tell Apex Codester what you want to launch, improve, or grow. Send a brief for your website, Shopify store, software, or marketing project.",
} as const;
