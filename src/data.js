// Every fact below comes from incubyte.co case-study pages (read 8 Dec 2026).
const CS = "https://incubyte.co/case-studies/";
const tag = (slug) => `?utm_source=one-pager&utm_medium=print&utm_campaign=${slug}`;

export const STUDIES = [
  {
    id: "fhir",
    slug: "beyond-fhir-ehr-data-access",
    industry: "US health tech",
    service: "AI Modernization",
    title: "Beyond FHIR",
    headline: "Reaching the EHR data the standard doesn't expose",
    lede:
      "Clinicians can now reach the parts of their EHR that FHIR leaves out, without waiting on the EHR vendor for a new integration.",
    stats: [
      { v: "180K+", l: "physicians and nurse practitioners it could reach" },
      { v: "110K+", l: "facilities, with zero new integration work" },
      { v: "1000s", l: "of endpoints, not just the 200 to 300 FHIR exposes" },
    ],
    challenge:
      "The provider directory, provider messaging, eligibility files and progress-note write-back all sit outside FHIR, behind the vendor's own interfaces. The choice was to go without, or wait for a custom API.",
    built:
      "A browser extension that works with the EHR's own APIs directly, so agentic automations can run on any web application the clinicians already use.",
    quote:
      "It's great that we have built this browser extension. I am very excited that we can now use it with any web application to expand agentic automations for their use cases.",
    who: "From the client",
    meta: "2+ years, ongoing · entire tech org, ~21 people",
  },
  {
    id: "saywell",
    slug: "close-the-therapy-gap-with-claude",
    industry: "Pediatric health tech",
    service: "AI Modernization",
    title: "SayWell",
    headline: "A therapist's weekly goal, turned into a daily prompt for caregivers",
    lede:
      "A child's therapy runs about an hour a week. Incubyte built the layer that keeps progress moving through the other 167 hours.",
    stats: [
      { v: "1,645", l: "caregiver prompts from 58 session notes" },
      { v: "<1%", l: "failure rate across 1,659 attempts" },
      { v: "17", l: "caregivers using it in production" },
    ],
    challenge:
      "A parent facing a hard moment at 7am on a Tuesday had nothing from earlier sessions to draw on, and the clinic had no record of what happened at home between appointments.",
    built:
      "A pipeline where a provider speaks or types a goal in under a minute and Claude turns it into prompts a caregiver can use the same day. Claude's role is bounded on purpose: no diagnosis, no advice beyond what the provider said.",
    quote: null,
    who: null,
    meta: "16 care recipients · 5 therapists",
  },
  {
    id: "global",
    slug: "international-expansion-of-mental-healthcare-solution",
    industry: "Healthcare",
    service: "Internationalization",
    title: "Mental health, worldwide",
    headline: "A $2B mental health platform that only spoke English, made global",
    lede:
      "Incubyte made the product ready for any language across frontend, backend and email, and added right-to-left support.",
    stats: [
      { v: "52+", l: "countries with product presence" },
      { v: "22+", l: "languages supported" },
      { v: "15k+", l: "global users added" },
    ],
    challenge:
      "After a Series C and a $2 billion valuation, the platform still served only English speakers in the US. Going global meant scaling the design and adding new countries and languages.",
    built:
      "Content moved out of the code into language files, helpline numbers shown by the user's location, and translations wired into the pull-request workflow so no developer has to handle them by hand.",
    quote: null,
    who: null,
    meta: "Global-ready in 3 months",
  },
  {
    id: "monnai",
    slug: "monnai-goes-from-dream-to-delivery-in-90-daysacross-11-countries",
    industry: "Fintech",
    service: "New Software Craft",
    title: "Monnai",
    headline: "From a blank slate to a global product in 90 days",
    lede: "Incubyte helped Monnai launch a new fintech product across 11 countries in three months.",
    stats: [
      { v: "3", l: "months to go live" },
      { v: "92%", l: "automatically tested" },
      { v: "$6.5M", l: "funding raised in one year" },
    ],
    challenge:
      "Financial companies were making decisions on outdated, local data. Monnai wanted to offer 500+ standardized consumer data points that work across borders.",
    built:
      "Cloud infrastructure for availability and security from day one, then a walking skeleton that grew into a global API, built to scale while Monnai hired its own team.",
    quote:
      "They stood out as an agency that focused heavily on quality in addition to just getting things done.",
    who: "Monnai",
    meta: "11 countries",
  },
  {
    id: "apps",
    slug: "native-apps-from-a-web-platform-with-claude",
    industry: "Sports facility software",
    service: "AI Product Engineering",
    title: "Two apps in a month",
    headline: "Coaches and families now run the platform from their phones",
    lede:
      "Incubyte used AI to build two apps for a sports facility platform, and checked every screen against its own coding standards.",
    stats: [
      { v: "2", l: "apps: coaches, and guardians + athletes" },
      { v: "~15", l: "days" },
      { v: "100%", l: "of the web version's features" },
    ],
    challenge:
      "The platform only worked on the web. To take attendance or message a parent, a coach had to open a browser and log in, though most of that work happens on the move.",
    built:
      "Engineers built the shared design system first, then put Claude to work reading the web code and APIs and writing each screen. Engineers checked every screen before it shipped.",
    quote: null,
    who: null,
    meta: "Shipped inside the month the client asked for",
  },
  {
    id: "hiring",
    slug: "recruiters-build-hiring-tools-with-claude",
    industry: "Software engineering services",
    service: "AI Enablement",
    title: "Recruiters who build",
    headline: "Five recruiters run hiring for a 182-person company, and still make every call",
    lede:
      "Incubyte's own recruiting team, most of them not engineers, built their own hiring tools with Claude.",
    stats: [
      { v: "5", l: "recruiters for 182 people" },
      { v: "11,000+", l: "applications in six months" },
      { v: "500", l: "applications a single post can pull in three days" },
    ],
    challenge:
      "Applications, offers and offer letters lived in tools that didn't talk to each other. Screening was by hand, and reviewing a technical test waited four or five days on an engineer.",
    built:
      "The recruiters connected Claude to Zoho, their applicant tracker. It now reads each batch of applications against the job description and must-have skills before a recruiter picks up the phone.",
    quote: null,
    who: null,
    meta: "Incubyte, on itself",
  },
].map((s) => ({ ...s, url: CS + s.slug + "/", qrUrl: CS + s.slug + "/" + tag(s.id) }));

export const TALK = "https://incubyte.co/talk-to-us/";
export const PORTFOLIO = "https://dhruvpaleja.vercel.app";
export const EMAIL = "chindhru@gmail.com";
export const LINKEDIN = "https://linkedin.com/in/dhruvpaleja";
