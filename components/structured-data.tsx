// JSON-LD structured data. This does not create backlinks, but it tells search
// engines AND answer engines (AI Overviews, ChatGPT, Claude, Gemini,
// Perplexity, Copilot) that AIMERGE, Manuj Aggarwal, and TetraNoodle are one
// connected entity graph, so the few links the site does earn are attributed to
// a recognised organisation rather than an anonymous URL. @id values are shared
// across the graph so the nodes reference each other.
//
// Scoping rule enforced throughout this file: a node ships ONLY on the route
// whose visible content backs it. Google's structured-data policy treats markup
// that is not represented on the page as spam and applies manual actions
// per-site, so one over-broad node puts every other page's markup at risk.
//
// Origin comes from lib/site.ts (single source of truth). The sameAs profiles
// below are the parent brand / external profiles and stay distinct on purpose.
import {
  CONTACT_EMAIL,
  PUBLISHER,
  ROUTES,
  SITE_URL as SITE,
  absoluteUrl,
  slugify,
} from "@/lib/site";

// Same-entity profiles. Add the brand's public X / YouTube URLs here as they go
// live, each one strengthens entity recognition.
const ORG_SAME_AS = [
  "https://www.aimerge.live",
  "https://tetranoodle.com",
  "https://www.linkedin.com/company/tetranoodle",
];

// Manuj's public author / speaker / social profiles.
const FOUNDER_SAME_AS: string[] = [
  "https://www.linkedin.com/in/manujaggarwal",
  "https://manujaggarwal.com",
  "https://manuj.ca",
];

// Stable @id fragments, referenced from several nodes and from page graphs.
const ID = {
  org: `${SITE}/#organization`,
  manuj: `${SITE}/#manuj`,
  website: `${SITE}/#website`,
  service: `${SITE}/#service`,
} as const;

/** `knowsAbout` / `about` topic entities. Naming the subject matter explicitly
 *  is what lets an answer engine resolve "who covers healthcare operations
 *  belief mapping" to this organisation instead of guessing from prose. */
const TOPICS = [
  "Healthcare operations",
  "Operating assumptions in organizations",
  "Artificial intelligence adoption in healthcare",
  "Referral and document intake workflows",
  "Patient access and scheduling operations",
  "Revenue cycle operations",
  "AI governance",
  "Retrieval-augmented generation",
  "Organizational decision-making",
];

// ---------------------------------------------------------------------------
// Site-wide graph: entity nodes that are true on EVERY route.
// Rendered from app/layout.tsx.
//
// The Service node is site-wide rather than homepage-only because the free
// score is the site's entire subject and its CTA is in the header of every
// page. It is not a rich-result type, so it carries no
// markup-without-content risk.
// ---------------------------------------------------------------------------
const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ID.org,
      name: "AIMERGE",
      alternateName: ["AI Merge", "AIMERGE Healthcare Operations"],
      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icon/logo.png`,
        width: 1274,
        height: 179,
      },
      email: CONTACT_EMAIL,
      description:
        "AI Merge offers the free Healthcare Operations Belief Score: a personalized reflection of the operating assumption an organization repeatedly acts as though true, built from a leader's own account of one business moment. Its public mechanism is the Business Belief Map. Educational and strategic; not an operational, financial, clinical, privacy, security, compliance, or legal audit.",
      founder: { "@id": ID.manuj },
      knowsAbout: TOPICS,
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
      parentOrganization: {
        "@type": "Organization",
        name: PUBLISHER,
        url: "https://tetranoodle.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Vancouver",
          addressRegion: "BC",
          addressCountry: "CA",
        },
      },
      sameAs: ORG_SAME_AS,
    },
    {
      "@type": "Person",
      "@id": ID.manuj,
      name: "Manuj Aggarwal",
      givenName: "Manuj",
      familyName: "Aggarwal",
      jobTitle: "Founder and Chief Information Officer",
      image: `${SITE}/manuj/b76742c9-4955-439c-8a3e-e66d1b07fd3b.jpg`,
      worksFor: { "@id": ID.org },
      knowsAbout: TOPICS,
      description:
        "Founder of AIMERGE and TetraNoodle Technologies. 25-year technology career shipping AI systems with teams at IBM, Microsoft, Pearson, T-Mobile, and the United Nations. Holder of four patents and published in the Mensa Research Journal.",
      sameAs: FOUNDER_SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": ID.website,
      url: SITE,
      name: "AIMERGE",
      description:
        "The free Healthcare Operations Belief Score: see the operating assumption your organization repeatedly acts as though true.",
      publisher: { "@id": ID.org },
      about: { "@id": ID.service },
      inLanguage: "en",
    },
    {
      // The offering itself. `serviceOutput` and the zero-price Offer are what
      // let an answer engine state plainly that the score is free and what a
      // respondent actually receives.
      "@type": "Service",
      "@id": ID.service,
      name: "Healthcare Operations Belief Score",
      alternateName: "Free Healthcare Operations Belief Score",
      serviceType: "Organizational assessment and strategic reflection tool",
      url: SITE,
      provider: { "@id": ID.org },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
      ],
      description:
        "A free, personalized reflection built from one recurring business moment a healthcare operations leader describes in their own words. It returns a Healthcare Operations Belief Profile naming the repeated business moment, the current operating response, the real friction, a possible operating belief, the cost or unrealized opportunity, the moment to watch, and one bounded piece of next evidence. It is educational and strategic, not an operational, financial, clinical, privacy, security, compliance, or legal audit, and it requires no patient-specific information.",
      audience: {
        "@type": "BusinessAudience",
        name: "Healthcare operations leaders",
        audienceType:
          "Healthcare CEOs and owners, COOs and operations leaders, patient-access and intake leaders, finance and revenue-cycle leaders, CIO / IT / privacy / security / AI sponsors, and sales and provider-integration leaders",
      },
      serviceOutput: {
        "@type": "Thing",
        name: "Healthcare Operations Belief Profile",
        description:
          "A personalized profile naming the repeated business moment, the current operating response, the real friction, a possible operating belief, the business cost or opportunity, the moment to watch, and the first evidence worth considering.",
      },
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        description:
          "The complete Belief Profile is delivered free, with no credit card required, before any paid offer is presented.",
      },
    },
  ],
};

// JSON.stringify output is safe to inject; there is no user input here.
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Entity graph true on every route. Rendered from app/layout.tsx. */
export function StructuredData() {
  return <JsonLd data={siteGraph} />;
}

// ---------------------------------------------------------------------------
// Per-page nodes.
// ---------------------------------------------------------------------------

export type FaqEntry = { question: string; answer: string };

/** FAQPage `mainEntity` array. Callers pass the SAME text that renders on the
 *  page: Google penalises FAQ markup that diverges from visible content, and an
 *  answer engine that quotes markup a reader cannot find loses trust in the
 *  whole domain. */
const faqEntity = (faqs: FaqEntry[]) =>
  faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  }));

/**
 * WebPage + BreadcrumbList for any route, plus whatever page-specific nodes the
 * caller supplies. Every page gets an explicit `about` edge to the Service and
 * an `isPartOf` edge to the WebSite, which is what turns six loose URLs into
 * one machine-readable site.
 *
 * `breadcrumb` is omitted on the homepage (a one-item trail is noise) and
 * rendered as a two-item Home → page trail everywhere else, matching the
 * visible breadcrumb in components/content-page.tsx.
 */
export function PageStructuredData({
  name,
  path,
  description,
  updated,
  faqs,
  speakableSelectors,
  extraNodes = [],
}: {
  name: string;
  path: string;
  description: string;
  /** ISO date from the lib/site.ts route registry. */
  updated: string;
  faqs?: FaqEntry[];
  /** CSS selectors for the passages a voice assistant should read aloud. */
  speakableSelectors?: string[];
  extraNodes?: object[];
}) {
  const url = absoluteUrl(path);
  const isHome = path === "/";
  const breadcrumbId = `${url}#breadcrumb`;

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": ID.website },
    about: { "@id": ID.service },
    publisher: { "@id": ID.org },
    inLanguage: "en",
    dateModified: updated,
  };

  if (speakableSelectors?.length) {
    webPage.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    };
  }

  const nodes: object[] = [webPage];

  if (!isHome) {
    webPage.breadcrumb = { "@id": breadcrumbId };
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    });
  }

  if (faqs?.length) {
    const faqId = `${url}#faq`;
    webPage.mainEntity = { "@id": faqId };
    nodes.push({
      "@type": "FAQPage",
      "@id": faqId,
      url,
      mainEntity: faqEntity(faqs),
    });
  }

  nodes.push(...extraNodes);

  return <JsonLd data={{ "@context": "https://schema.org", "@graph": nodes }} />;
}

// ---------------------------------------------------------------------------
// Homepage-only nodes: content that exists ONLY on "/".
// ---------------------------------------------------------------------------

/** The hero VSL. `duration` is deliberately absent: the source file's duration
 *  could not be verified, and an invented duration is a worse signal than a
 *  missing optional property. Add it once the final cut is measured. */
export const videoNode = {
  "@type": "VideoObject",
  "@id": `${SITE}/#vsl`,
  name: "AI Merge Healthcare Operations Belief Profile introduction",
  description:
    "What the free Healthcare Operations Belief Profile examines: the operating assumption an organization repeatedly acts as though true, built from one leader's account of a recurring operational moment.",
  contentUrl: `${SITE}/video/vsl-b2b-v1.mp4`,
  thumbnail: {
    "@type": "ImageObject",
    url: `${SITE}/video/vsl-b2b-poster.jpg`,
    width: 1920,
    height: 1080,
  },
  thumbnailUrl: `${SITE}/video/vsl-b2b-poster.jpg`,
  // TODO(launch): set to the real publish date of the final VSL cut.
  uploadDate: "2026-07-23",
  publisher: { "@id": ID.org },
  inLanguage: "en",
  isFamilyFriendly: true,
};

/** The four-step process rendered in the "How the Score Works" block. Google
 *  retired HowTo rich results in 2023, but the markup remains valid schema.org
 *  and is read by answer engines, which is the audience that matters here. */
export const howToNode = {
  "@type": "HowTo",
  "@id": `${SITE}/#howto`,
  name: "How to get your free Healthcare Operations Belief Score",
  description:
    "Four steps from one recurring healthcare operations moment to a personalized Belief Profile you can examine, correct, share, or reject.",
  // No `totalTime`: the site never states how long the reflection takes, and a
  // guessed duration is a factual claim an answer engine would repeat as ours.
  estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: 0 },
  supply: {
    "@type": "HowToSupply",
    name: "One recurring operating moment you can describe in your own words",
  },
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Choose one repeated business moment",
      text: "Focus on one situation: a familiar question that requires repeated research, a highly manual referral workflow, or a scheduling decision that leaves the system. Not the whole organization.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Describe what happens",
      text: "Answer a short set of guided questions in your own words. No consulting language, no complete data, and no patient-specific information required.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Receive your Belief Profile",
      text: "You receive the repeated business moment, the current response, the real friction, a possible operating belief, the cost or opportunity, the moment to watch, and one piece of next evidence.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Decide what fits",
      text: "Treat the result as a structured operating hypothesis. Review it, correct it, share it with the right stakeholders, and refine or reject what does not fit.",
    },
  ],
};

/** The Mensa Research Journal publication behind the methodology. */
export const publicationNode = {
  "@type": "ScholarlyArticle",
  "@id": `${SITE}/#mensa`,
  name: "AI Merge belief update protocol",
  author: { "@id": ID.manuj },
  publisher: { "@id": ID.org },
  datePublished: "2025",
  about: TOPICS,
  isPartOf: {
    "@type": "PublicationVolume",
    volumeNumber: "56",
    issueNumber: "2",
    datePublished: "2025",
    isPartOf: {
      "@type": "Periodical",
      name: "Mensa Research Journal",
      issn: "0270-5230",
    },
  },
};

/** Glossary terms, emitted as a DefinedTermSet on /glossary. This is the node
 *  that lets an assistant answer "what is a Business Belief Map" with the
 *  site's own definition rather than a paraphrase of the marketing copy. */
export function definedTermSetNode(
  terms: { term: string; definition: string }[]
) {
  const url = absoluteUrl(ROUTES.glossary.path);
  return {
    "@type": "DefinedTermSet",
    "@id": `${url}#terms`,
    name: "AI Merge healthcare operations glossary",
    url,
    description:
      "Definitions of the terms used by the Healthcare Operations Belief Score, including business belief, Business Belief Map, and Belief Profile.",
    inLanguage: "en",
    publisher: { "@id": ID.org },
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${slugify(t.term)}`,
      name: t.term,
      description: t.definition,
      inDefinedTermSet: { "@id": `${url}#terms` },
      url: `${url}#${slugify(t.term)}`,
    })),
  };
}
