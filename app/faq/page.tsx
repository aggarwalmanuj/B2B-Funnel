import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { ScorecardCta } from "@/components/scorecard-cta";
import {
  ALL_FAQ_PAGE_FAQS,
  ESSENTIAL_FAQS,
  FAQ_GROUPS,
  toFaqEntries,
  type Faq,
} from "@/lib/faq";
import { pageMetadata, relatedLinks } from "@/lib/seo";
import { slugify } from "@/lib/site";

// The site was a single doorway page: every answer lived inside a collapsed
// accordion on "/", and nothing on the domain answered "what IS a healthcare
// operations belief score" in a form an answer engine can lift and cite.
//
// This page is the citation surface. Questions render EXPANDED rather than in
// an accordion: <details> content is crawlable, but an extractor has to decide
// whether hidden text is page content, and a visible answer removes that
// judgment call entirely. Every question is an anchored <h3>, so an assistant
// citing this page can deep-link to the exact passage it quoted.

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Direct answers on the free Healthcare Operations Belief Score: what it is, who it is for, how it differs from an audit or AI readiness assessment, and what it costs.",
  route: "faq",
});

/** One question. `h3` inside the group's `h2` keeps the outline linear, and the
 *  id makes every answer independently citable. */
function Question({ faq }: { faq: Faq }) {
  const id = slugify(faq.q);
  return (
    <div className="border-t border-line pt-6 first:border-t-0 first:pt-0">
      <h3 id={id} className="text-title scroll-mt-24">
        {faq.q}
      </h3>
      <div className="mt-3 space-y-3">
        {faq.a.map((paragraph, i) => (
          <p key={i} className={i === 0 ? "text-fg" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

const GROUPS = [
  ...FAQ_GROUPS,
  {
    heading: "Scope and limits",
    intro:
      "The categorical boundaries of the score. These are the same answers shown on the home page.",
    faqs: ESSENTIAL_FAQS,
  },
];

export default function FaqPage() {
  return (
    <ContentPage
      route="faq"
      title="Frequently Asked Questions"
      description="Direct answers about the free Healthcare Operations Belief Score: what it is, who it is for, how it compares to an audit or AI readiness assessment, and how your data is handled."
      // Every visible question below is in the markup, and every answer in the
      // markup is visible below. That equivalence is the whole reason both are
      // generated from lib/faq.ts.
      faqs={toFaqEntries(ALL_FAQ_PAGE_FAQS)}
      related={relatedLinks("glossary", "aiDataDisclosure", "operationsDisclaimer", "privacy")}
      summary={
        <p>
          The{" "}
          <strong className="font-medium text-fg">
            Healthcare Operations Belief Score
          </strong>{" "}
          is a free, personalized reflection that names the operating
          assumption a healthcare organization repeatedly acts as though true,
          built from one recurring business moment a leader describes in their
          own words. It is educational and strategic, not an audit, and it
          requires no patient-specific information.
        </p>
      }
    >
      {/* On-page jump list. Gives the page an internal link graph of its own,
          and gives a reader on a phone a way past 20 questions. */}
      <nav aria-label="On this page" className="rounded-2xl border border-line bg-card p-6">
        <h2 className="text-eyebrow text-faint">On this page</h2>
        <ul className="mt-4 grid list-none gap-2.5 sm:grid-cols-2">
          {GROUPS.map((group) => (
            <li key={group.heading} className="flex items-start gap-2.5">
              <span className="list-dot mt-2 shrink-0" aria-hidden />
              <a
                href={`#${slugify(group.heading)}`}
                className="text-muted transition-colors hover:text-fg"
              >
                {group.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((group) => (
        <section key={group.heading}>
          <h2 id={slugify(group.heading)} className="text-headline scroll-mt-24">
            {group.heading}
          </h2>
          <p className="mt-3 text-faint">{group.intro}</p>
          <div className="mt-8 space-y-6">
            {group.faqs.map((faq) => (
              <Question key={faq.q} faq={faq} />
            ))}
          </div>
        </section>
      ))}

      <section className="rounded-2xl border border-line bg-card p-7 text-center sm:p-9">
        <h2 className="text-title">Still deciding?</h2>
        <p className="mt-3">
          The fastest way to see what the score does is to run it on one
          operating moment you already know well.
        </p>
        <div className="mt-6 flex justify-center">
          <span className="cta-halo">
            <ScorecardCta variant="signal" size="lg" location="faq_page">
              Get Your Free Healthcare Operations Belief Score
            </ScorecardCta>
          </span>
        </div>
        <p className="mt-4 text-sm text-faint">
          Free · Personalized · No credit card · No patient-specific
          information required
        </p>
      </section>
    </ContentPage>
  );
}
