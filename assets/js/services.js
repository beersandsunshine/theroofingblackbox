/* ============================================================
   The Roofing Black Box — à la carte service catalog
   ------------------------------------------------------------
   This is the single source of truth for the service menu.
   To add a 9th service: append one object to this array.
   Nothing else needs to change — the menu, filters, and
   scorecard recommendations all render from here.

   Each service object:
     id        unique slug (used by scorecard mapping + anchors)
     n         number shown in the circle glyph
     title     card heading
     tag       short category label
     blurb     one–two sentence pitch (no pricing)
     bullets   what's included (array)
     outcome   the "so what" line
     href      optional external link (e.g. the live product)
     linkText  label for that link
   ============================================================ */

window.BLACKBOX_SERVICES = [
  {
    id: "website",
    n: "01",
    title: "Website Build",
    tag: "Foundation",
    blurb: "A fast, mobile-first roofing website built to turn a Google click into a booked estimate — not just a brochure.",
    bullets: [
      "Conversion-first layout and copy",
      "Click-to-call + instant quote form",
      "Service-area and services pages that rank",
      "Hosted, secured, and maintained"
    ],
    outcome: "You look like the biggest roofer in town — before you pick up the phone."
  },
  {
    id: "branding",
    n: "02",
    title: "Branding Package",
    tag: "Identity",
    blurb: "Logo, colors, truck-to-proposal consistency. One look that follows the customer from the yard sign to the signed contract.",
    bullets: [
      "Logo + color system",
      "Truck, yard-sign, and shirt-ready art",
      "Proposal and letterhead templates",
      "Social and Google profile assets"
    ],
    outcome: "The homeowner trusts you before you knock — because you look established."
  },
  {
    id: "seo",
    n: "03",
    title: "SEO + Google Visibility",
    tag: "Get Found",
    blurb: "Own the map pack and the first page for the roofs you actually want to bid in your service area.",
    bullets: [
      "Google Business Profile optimization",
      "Local + service-area keyword targeting",
      "Review generation system",
      "Ongoing content that compounds"
    ],
    outcome: "When they Google \"roofer near me,\" you're the first name they call."
  },
  {
    id: "estimate",
    n: "04",
    title: "Estimate Automation",
    tag: "Live Product",
    blurb: "Upload the plans or measurement report — Black Box runs the takeoff and builds your bid sheet in about a minute.",
    bullets: [
      "Reads plans, reports, and photos",
      "Auto square count + scope + difficulty",
      "You set price and warranty",
      "Bid sheet out in ~60 seconds"
    ],
    outcome: "A two-hour takeoff becomes a one-minute bid.",
    href: "https://roofingblackbox.com/",
    linkText: "See the live tool"
  },
  {
    id: "proposals",
    n: "05",
    title: "Commercial Proposals",
    tag: "Close Bigger",
    blurb: "GC-ready commercial proposals with the scope, general conditions, and formality that big jobs demand.",
    bullets: [
      "Commercial-format scope of work",
      "General conditions + submittals language",
      "Per-square and lump-sum pricing tables",
      "Clean, GC-ready document"
    ],
    outcome: "You stop leaving money on the table on jobs you're already bidding."
  },
  {
    id: "financing",
    n: "06",
    title: "Financing Offer Integration",
    tag: "More Yeses",
    blurb: "Put \"monthly payment\" in front of every homeowner so price stops being the reason you lose the job.",
    bullets: [
      "Financing partner setup",
      "\"Payments as low as…\" on your site + proposals",
      "Pre-qualification flow",
      "Sales team talk track"
    ],
    outcome: "The homeowner stops shopping on price and starts picking a payment."
  },
  {
    id: "leads",
    n: "07",
    title: "Lead Generation",
    tag: "Fill The Pipe",
    blurb: "Paid and organic lead channels tuned to your service area, feeding qualified homeowners into your pipeline.",
    bullets: [
      "Local ad campaign build + management",
      "Landing pages that convert",
      "Lead routing to your phone/inbox",
      "Weekly performance reporting"
    ],
    outcome: "You wake up to booked estimates instead of chasing them."
  },
  {
    id: "referral",
    n: "08",
    title: "Referral Partner Program",
    tag: "Compounding",
    blurb: "A structured program that turns happy customers and trade partners into a steady referral engine.",
    bullets: [
      "Partner + customer referral tracking",
      "One-time bounty structure",
      "Automated follow-up + payouts",
      "Branded referral assets"
    ],
    outcome: "Your best jobs start bringing you your next best jobs."
  }
];
