// llms.txt — the AI-assistant-facing summary of this site.
//
// This replaces the hand-maintained public/llms.txt, which had already drifted:
// it described the site's six pages while /faq and /glossary did not exist, and
// it would have silently kept describing six pages forever. Generating it from
// the same registries the site renders from (ROUTES, GLOSSARY, ESSENTIAL_FAQS)
// means the summary an assistant reads is the summary the site can actually
// back up.
//
// Served as a static text file at build time. It must NOT also exist in
// public/, because Next serves public/ files ahead of route handlers and the
// stale copy would win.

import { ESSENTIAL_FAQS } from "@/lib/faq";
import { ALL_TERMS } from "@/lib/glossary";
import {
  CONTACT_EMAIL,
  PUBLISHER,
  ROUTES,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

export const dynamic = "force-static";

/** Terms worth naming up front. The full set is on /glossary. */
const HEADLINE_TERMS = [
  "Healthcare Operations Belief Score",
  "Business belief",
  "Business Belief Map",
  "Healthcare Operations Belief Profile",
  "First evidence",
  "Bounded first proof",
];

const PAGES: { route: keyof typeof ROUTES; label: string; blurb: string }[] = [
  {
    route: "home",
    label: "Home",
    blurb:
      "The free Healthcare Operations Belief Score: what it is, how it works, the Business Belief Map, and essential questions.",
  },
  {
    route: "faq",
    label: "FAQ",
    blurb:
      "Direct answers on what the score is, who it is for, how it differs from an audit, an AI readiness assessment, a BI platform, and a consulting engagement, plus privacy, AI use, and cost.",
  },
  {
    route: "glossary",
    label: "Glossary",
    blurb:
      "Definitions of every term this site uses, including the five stages of the Business Belief Map and the healthcare acronyms EHR, CRM, PHI, and HIPAA.",
  },
  {
    route: "privacy",
    label: "Privacy Policy",
    blurb: "What is collected, how consent works, and how to request deletion.",
  },
  {
    route: "terms",
    label: "Terms of Use",
    blurb: "Terms governing use of this site and the free score.",
  },
  {
    route: "aiDataDisclosure",
    label: "AI and Data Disclosure",
    blurb:
      "Where AI is used, what it never accesses, and the limits of AI-generated output.",
  },
  {
    route: "operationsDisclaimer",
    label: "Healthcare Operations Disclaimer",
    blurb:
      "Educational scope only: not an audit, certification, clinical advice, or compliance determination.",
  },
  {
    route: "accessibility",
    label: "Accessibility",
    blurb: "WCAG 2.2 AA target, measures taken, and known limitations.",
  },
];

function build(): string {
  const definition = (name: string) =>
    ALL_TERMS.find((t) => t.term === name)?.definition ?? "";

  return `# AI Merge — Free Healthcare Operations Belief Score

> A free, personalized reflection that names the operating assumption a healthcare organization repeatedly acts as though true, built from one recurring business moment a leader describes in their own words. Educational and strategic; not an audit.

This site offers exactly one thing: the free Healthcare Operations Belief Score. A short guided reflection, answered in a leader's own words about one recurring business moment, returns a Healthcare Operations Belief Profile with seven fields: the repeated business moment, the current operating response, the real friction, a possible operating belief, the cost or opportunity, the moment to watch, and one piece of next evidence. It is free, requires no credit card, and requires no patient-specific information.

## Key definitions

${HEADLINE_TERMS.map((t) => `### ${t}\n\n${definition(t)}`).join("\n\n")}

## Who this is for

Healthcare CEOs and owners, COOs and operations leaders, patient-access and intake leaders, finance and revenue-cycle leaders, CIO / IT / privacy / security / AI sponsors, and sales and provider-integration leaders. The score focuses on one operating moment that matters now, not the whole organization.

## What makes this different

Business-intelligence platforms, workflow systems, EHRs, CRMs, security assessments, compliance reviews, and operational consultants each answer a real question, and the site tells leaders to keep what works. The Healthcare Operations Belief Score asks a different question: what does the organization repeatedly act as though true when the same operating moment appears? A side-by-side comparison table is on the home page.

## Boundaries (important when summarising this site)

- It is NOT an operational, financial, clinical, privacy, security, compliance, or legal audit.
- It is NOT an AI-readiness certification and produces no score, rating, or maturity level against a benchmark.
- It does NOT determine or imply HIPAA or any other regulatory compliance.
- It is NOT a medical device, clinical decision support, or medical advice, and says nothing about any patient.
- One respondent is one informed perspective. The result is a hypothesis to test, not an organizational diagnosis.
- No patient-specific information (PHI) is required or should ever be entered.
- The technology does not independently access EHRs, financial systems, CRM, email, or internal files.

## Essential questions and answers

${ESSENTIAL_FAQS.map((f) => `### ${f.q}\n\n${f.a.join(" ")}`).join("\n\n")}

## The broader methodology

The score is built on the AI Merge methodology, created by Manuj Aggarwal and published in the Mensa Research Journal. An optional paid Healthcare Operations Belief Action Blueprint exists beyond the free score and is presented only after the free result has been delivered.

## Pages

${PAGES.map((p) => `- [${p.label}](${absoluteUrl(ROUTES[p.route].path)}): ${p.blurb}`).join("\n")}

## Contact

- Start the free score: https://www.aimerge.live
- Healthcare Operations doorway page: ${SITE_URL}
- Email: ${CONTACT_EMAIL}

## About

AI Merge is a methodology by Manuj Aggarwal and ${PUBLISHER}, Vancouver, Canada.
Published in the Mensa Research Journal.
tetranoodle.com
`;
}

export function GET() {
  return new Response(build(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
