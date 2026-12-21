# Content to replace

Real names, numbers, and URLs only. Do not publish the bracketed tokens.

| Token | Where it appears | Needed |
| --- | --- | --- |
| `[YEAR]` | Hero eyebrow, statement, legacy timeline | Year the studio was founded |
| `[N]` | Hero subcopy, meta description, countries stat, legacy stat | Number of countries |
| `[N]+` | Projects stat, legacy stat | Project count |
| `[N]` | Years stat, legacy stat | Years in practice |
| `[EMAIL]` | Menu, footer | Public studio email |
| `[LINKEDIN_URL]` | Menu, footer | LinkedIn profile URL |
| `[INSTAGRAM_URL]` | Menu, footer | Instagram profile URL |
| `[X_URL]` | Menu, footer | X profile URL |
| `[SHOWREEL VIDEO]` | Showreel section and lightbox | Master film file or hosted URL, plus a poster frame |
| `[CLIENT LOGO 1]`–`[CLIENT LOGO 6]` | Logo marquee | Logo files and permission to show them |
| `[SERVICE VISUAL: Engineering]` | Services preview | Real preview still |
| `[SERVICE VISUAL: Commerce]` | Services preview | Real preview still |
| `[SERVICE VISUAL: Automation]` | Services preview | Real preview still |
| `[SERVICE VISUAL: Growth]` | Services preview | Real preview still |
| `[CLIENT 1]`–`[CLIENT 6]` | Selected work | Client name |
| `[INDUSTRY 1]`–`[INDUSTRY 6]` | Selected work | Industry |
| `[COUNTRY 1]`–`[COUNTRY 6]` | Selected work | Country |
| `[SERVICES 1]`–`[SERVICES 6]` | Selected work | Services used |
| `[YEAR 1]`–`[YEAR 6]` | Selected work | Project year |
| `[SLUG 1]`–`[SLUG 6]` | Case study links | URL slug |
| `[METRIC 1A]`–`[METRIC 6B]` | Selected work | Real result figures |
| `[METRIC LABEL 1A]`–`[METRIC LABEL 6B]` | Selected work | What each figure measures |
| `[CASE VISUAL 1]`–`[CASE VISUAL 6]` | Selected work | Screenshots or device mockups |
| Projects, Countries, Years | Numbers and years | Confirmed counts. The cards show a dash until then |
| Founded | Numbers and years | The opening year, and one line on how the studio started |
| First mark | Numbers and years | Year and the first public milestone |
| Next mark | Numbers and years | Year and the second milestone |
| Today | Numbers and years | Where the studio is working now |
| Awards card | Recognition | Award name, year, and link. The card says "None listed yet" until then |
| Clutch card | Recognition | Live Clutch profile URL |
| Google reviews card | Recognition | Live Google reviews URL |
| Partner badges card | Recognition | Verified partner status only. Do not add Shopify, GoHighLevel, or Google Partner marks unless the account is confirmed |
| `[QUOTE 1]`–`[QUOTE 3]` | Testimonials | Approved quote |
| `[NAME 1]`–`[NAME 3]` | Testimonials | Speaker name |
| `[ROLE 1]`–`[ROLE 3]` | Testimonials | Role |
| `[COMPANY 1]`–`[COMPANY 3]` | Testimonials | Company |
| `[COUNTRY 1]`–`[COUNTRY 3]` | Testimonials | Country (separate from the case-study country tokens) |
| `[LOGO 1]`–`[LOGO 3]` | Testimonials | Company logo |
| `[PUBLISH DATE 1]`–`[PUBLISH DATE 3]` | Insights | Publish date once the piece is live |
| `[PRICING RANGE]` | FAQ | Real price bands |
| `[TYPICAL TIMELINE]` | FAQ | Real planning ranges |
| `[TIME ZONE]` | FAQ | Studio time zone |
| `[SUPPORT WINDOW]` | FAQ | Response time after launch |
| `[BUDGET RANGE 1]`–`[BUDGET RANGE 3]` | Contact form | Budget choices |
| `[CAL_LINK]` | Contact section | Cal.com link |
| `[LEGAL NAME]` | Footer | Registered legal name |
| `[REG NO]` | Footer | Registration number |
| `[ADDRESS]` | Footer | Public address |
| `[WHATSAPP]` | Footer | WhatsApp number or link |

Also set `RESEND_API_KEY`, `RESEND_FROM`, and `CONTACT_TO` before the form can deliver mail. `CONTACT_WEBHOOK_URL` is optional.

## Phase 3 pages

These routes are live: `/services`, `/services/[slug]`, `/work`, `/work/project-01` through `/work/project-06`, `/about`, `/process`, `/contact`.

| Token | Where | Needed |
| --- | --- | --- |
| `[CHALLENGE 1]`–`[CHALLENGE 6]` | Case studies | The problem, in the client's words or yours |
| `[APPROACH 1]`–`[APPROACH 6]` | Case studies | How the work was framed |
| `[SOLUTION 1]`–`[SOLUTION 6]` | Case studies | What was built |
| `[TIMELINE 1]`–`[TIMELINE 6]` | Case studies | How long the engagement ran |
| `[STACK 1A]`–`[STACK 6C]` | Case studies | Tools actually used |
| `[CASE QUOTE 1]`–`[CASE QUOTE 6]` | Case studies | Approved quote |
| `[CASE NAME 1]`–`[CASE NAME 6]` | Case studies | Speaker |
| `[CASE ROLE 1]`–`[CASE ROLE 6]` | Case studies | Role |
| `[SHOT 1A]`–`[SHOT 6F]` | Case studies | Six frames per case |
| `[PERSON 1]`, `[PERSON 2]` | About | Names |
| `[ROLE 1]`, `[ROLE 2]` | About | Roles. These are separate from the testimonial role tokens |
| `[BIO 1]`, `[BIO 2]` | About | Short bios |
| `[CITY]` | About | Studio city |
| `[TEAM SIZE]` | About | Headcount, if you want it public |

Still ahead: `/insights`, `/insights/[slug]`, `/careers`, `/privacy`, `/terms`, `/cookies`.
