export const aboutPage = {
  eyebrow: "About",
  title: "A studio that stays after the launch.",
  lede: "Apex Codester designs, builds, and scales software for clients who expect the work to last. The founding year is [YEAR]. Names and headcount are listed only when they are confirmed.",
  story:
    "The studio started as a build practice and grew into the work around the build: the system, the store, the follow-up, and the way people find it. Since [YEAR] the standard has been the same. Write the edges. Build what was agreed. Leave it in a state another team can own.",
  principles: [
    {
      title: "Scope before spectacle",
      body: "The interesting version is the one that can be finished, explained, and kept.",
    },
    {
      title: "Ownership is part of the job",
      body: "Code, content models, and access move to the client when the phase is paid.",
    },
    {
      title: "Growth has to fit the product",
      body: "A channel is only as strong as the page and the offer it lands on.",
    },
  ],
  peopleTitle: "People",
  peopleNote: "Portraits and names are not published until we have them.",
  people: [
    { name: "[PERSON 1]", role: "[ROLE 1]", bio: "[BIO 1]" },
    { name: "[PERSON 2]", role: "[ROLE 2]", bio: "[BIO 2]" },
  ],
  studioTitle: "Studio",
  city: "[CITY]",
  team: "[TEAM SIZE]",
  timezone: "[TIME ZONE]",
} as const;

export const processPage = {
  eyebrow: "Process",
  title: "Six steps. Nothing implied.",
  lede: "Every engagement moves through the same line. The proposal names which steps are in this round, and what you need to bring to each one.",
  yourPart: [
    "You bring the decision maker and access to the current system.",
    "You choose what is in this round, and what waits.",
    "You review the flows before build starts.",
    "You join the reviews. We do not disappear until the end.",
    "You are on the release. The first week is part of the work.",
    "You tell us what the market did. We plan the next change from that.",
  ],
} as const;

export const contactPage = {
  eyebrow: "Contact",
  title: "Let’s talk about your next project.",
  lede: "Tell Apex Codester what you want to launch, improve, or grow. Send a brief for your website, Shopify store, software, or marketing project.",
} as const;
