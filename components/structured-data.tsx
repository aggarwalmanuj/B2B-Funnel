// JSON-LD structured data. This does not create backlinks, but it tells search
// engines that AIMERGE, Manuj Aggarwal, and TetraNoodle are one connected entity
// graph, so the few links the site does earn are attributed to a recognised
// organisation rather than an anonymous URL. @id values are shared across the
// graph so the nodes reference each other.
// Origin comes from lib/site.ts (single source of truth). The sameAs profiles
// below are the parent brand / external profiles and stay distinct on purpose.
import { SITE_URL as SITE } from "@/lib/site";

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

// ---------------------------------------------------------------------------
// Site-wide graph: entity nodes that are true on EVERY route.
// Rendered from app/layout.tsx.
// ---------------------------------------------------------------------------
const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "AIMERGE",
      url: SITE,
      logo: `${SITE}/icon/logo.png`,
      email: "feedback@tetranoodle.com",
      description:
        "AI Merge offers the free Healthcare Operations Belief Score: a personalized reflection of the operating assumption an organization repeatedly acts as though true, built from a leader's own account of one business moment. Its public mechanism is the Business Belief Map. Educational and strategic; not an operational, financial, clinical, privacy, security, compliance, or legal audit.",
      founder: { "@id": `${SITE}/#manuj` },
      parentOrganization: {
        "@type": "Organization",
        name: "TetraNoodle Technologies",
        url: "https://tetranoodle.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Vancouver",
          addressCountry: "CA",
        },
      },
      sameAs: ORG_SAME_AS,
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#manuj`,
      name: "Manuj Aggarwal",
      jobTitle: "Founder",
      image: `${SITE}/manuj/b76742c9-4955-439c-8a3e-e66d1b07fd3b.jpg`,
      worksFor: { "@id": `${SITE}/#organization` },
      description:
        "Founder of AIMERGE and TetraNoodle Technologies. 25-year technology career shipping AI systems with teams at IBM, Microsoft, Pearson, T-Mobile, and the United Nations.",
      sameAs: FOUNDER_SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "AIMERGE",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en",
    },
  ],
};

// ---------------------------------------------------------------------------
// Homepage-only graph: nodes that describe content which exists ONLY on "/".
//
// These used to live in the site-wide graph rendered by app/layout.tsx, which
// meant /privacy, /terms, /accessibility, /medical-disclaimer and
// /ai-data-disclosure all shipped FAQPage and VideoObject markup for an
// accordion and a video none of them contain. Google's structured-data
// policy treats markup that is not represented on the page as spam, and it
// applies manual actions per-site, so five bad pages put the homepage's own
// (valid) markup at risk. Scoped to the homepage, every node here is backed
// by visible on-page content.
// ---------------------------------------------------------------------------
const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // Mirrors the visible "Essential Questions" accordion 1:1, Google
      // penalizes FAQ markup that diverges from on-page content.
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a “business belief”?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A business belief is not a private thought held by the organization. It is a possible operating assumption the organization repeatedly acts as though true, visible through workflow design, ownership, escalation, incentives, system configuration, repeated decisions, approval patterns, and leadership behavior. The score treats it as a hypothesis, not an established fact.",
          },
        },
        {
          "@type": "Question",
          name: "Does the score claim belief causes the operational problem?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Healthcare operations conditions may result from staffing, software, data quality, regulation, privacy, security, financing, vendors, changing demand, professional judgment, unclear ownership, or capacity limits. The score examines one possible assumption operating inside those realities; it does not replace a technical or operational explanation.",
          },
        },
        {
          "@type": "Question",
          name: "Is this an operational, financial, security, compliance, or clinical audit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The Healthcare Operations Belief Score is an educational and strategic reflection tool. It does not certify operational performance, financial accuracy, cybersecurity, privacy, HIPAA compliance, legal compliance, clinical safety, or AI readiness. Qualified specialists should be involved where those judgments are required.",
          },
        },
        {
          "@type": "Question",
          name: "Can one person accurately score the whole organization?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No single respondent represents the complete organization. The result reflects the perspective and operating moment described by the person completing it. It is useful as a conversation starter, an executive hypothesis, a discovery input, or a route toward a bounded proof, not a complete organizational diagnosis.",
          },
        },
        {
          "@type": "Question",
          name: "Should we enter patient, employee, financial, or other sensitive information?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No patient-specific information should be required. Do not enter names, dates of birth, medical-record numbers, identifiable clinical details, account credentials, restricted financial records, or confidential employee information. Describe the operating pattern without exposing protected information.",
          },
        },
        {
          "@type": "Question",
          name: "Is AI deciding what is true about the organization?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Technology helps organize the information the respondent chooses to provide and may identify relationships across events, responses, decisions, friction, consequences, and repeated language. The system suggests a possible operating pattern and belief for review; people remain responsible for determining what is accurate and what action is appropriate.",
          },
        },
        {
          "@type": "Question",
          name: "What if the profile feels inaccurate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Treat it as a hypothesis. Keep what fits; correct, refine, or reject what does not. Where it matters, compare the result with another stakeholder, actual workflow evidence, system data, source documents, or qualified professional review.",
          },
        },
        {
          "@type": "Question",
          name: "Is the complete profile really free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You receive the complete free Healthcare Operations Belief Profile before any paid offer is presented, with no credit card required. Afterward, an optional Healthcare Operations Belief Action Blueprint may be offered to help define the earliest intervention point, a bounded first-proof opportunity, stakeholders, governance requirements, and an initial evidence plan. The paid next step is optional.",
          },
        },
      ],
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE}/#vsl`,
      name: "AI Merge Healthcare Operations Belief Profile introduction",
      description:
        "What the free Healthcare Operations Belief Profile examines: the operating assumption an organization repeatedly acts as though true, built from one leader's account of a recurring operational moment.",
      contentUrl: `${SITE}/video/vsl-b2b-v1.mp4`,
      thumbnailUrl: `${SITE}/video/vsl-b2b-poster.jpg`,
      // TODO(launch): set to the real publish date and duration of the final VSL cut.
      uploadDate: "2026-07-23",
      duration: "PT5M",
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE}/#mensa`,
      name: "AI Merge belief update protocol",
      author: { "@id": `${SITE}/#manuj` },
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: "56",
        issueNumber: "2",
        datePublished: "2025",
        isPartOf: {
          "@type": "Periodical",
          name: "Mensa Research Journal",
        },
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

/** FAQ + video nodes backed by visible homepage content. Homepage only. */
export function HomeStructuredData() {
  return <JsonLd data={homeGraph} />;
}

/**
 * BreadcrumbList for the legal / support routes. The site is one level deep, so
 * this is a two-item trail (Home → page). It gives Google an explicit
 * parent-child relationship instead of leaving it to infer one from the footer
 * nav, and lets the SERP render the site hierarchy rather than a raw URL.
 */
export function BreadcrumbStructuredData({
  name,
  path,
}: {
  name: string;
  path: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name, item: `${SITE}${path}` },
        ],
      }}
    />
  );
}
