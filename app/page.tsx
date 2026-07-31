import Image from "next/image";
import Link from "next/link";
import ReactDOM from "react-dom";
import { FaqItem } from "@/components/faq-item";
import { LandingAnalytics } from "@/components/landing-analytics";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { Reveal } from "@/components/reveal";
import { ScorecardCta } from "@/components/scorecard-cta";
import { SectionViewTracker } from "@/components/section-view-tracker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  PageStructuredData,
  howToNode,
  publicationNode,
  videoNode,
} from "@/components/structured-data";
import { TestimonialReel } from "@/components/testimonial-reel";
import { VslPlayer } from "@/components/vsl-player";
import type { CtaLocation } from "@/lib/analytics";
import { ESSENTIAL_FAQS, toFaqEntries } from "@/lib/faq";
import { LINKS } from "@/lib/seo";
import { ROUTES } from "@/lib/site";

/* ==========================================================================
   AI Merge, Healthcare Operations Belief Score doorway page.

   Same design system as the ADHD reference (Marine navy + one teal accent,
   Fraunces display + Inter, ambient lighting, VSL player). Structure and copy
   follow the authoritative spec `HEALTHCARE-OPS-Landing-Page.md` block by block
   (Blocks 01-14), cross-checked against the ICP matrix and the 99-Claude
   feedback B2B strategy. Block numbers appear only in comments, never on the
   page.

   Register (from the spec):
   - The free "Healthcare Operations Belief Score" is the ONLY primary offer.
     It produces a "Belief Profile"; its public mechanism is the "Business
     Belief Map." One CTA everywhere.
   - A business belief is a possible operating assumption visible through
     repeated processes, decisions, escalation, ownership, incentives, and
     system design, NOT a private thought or psychology. This framing repeats.
   - The score is not an operational, financial, clinical, privacy, security,
     compliance, or legal audit. Not an AI-readiness certification.
   - One respondent = one informed perspective, a hypothesis to test.
   - No PHI / patient-specific information. No urgency, scarcity, guarantees.
   - "VERIFY" markers in the spec (live URL, real product screenshot, patent /
     publication wording, proof) are kept as honest placeholders, not invented.
========================================================================== */

/* Prior professional work behind AI Merge, pedigree, not endorsement (the
   disclaimer below the row states this). Verify approved monochrome assets. */
const TRUST_LOGOS = [
  { src: "/logos/ibm.png", alt: "IBM" },
  { src: "/logos/microsoft.png", alt: "Microsoft" },
  { src: "/logos/tmobile.png", alt: "T-Mobile" },
  { src: "/logos/pearson.png", alt: "Pearson" },
  { src: "/logos/un.png", alt: "United Nations" },
];

const HERO_CRED_CHIPS = [
  "Four patents held by the creator",
  "Published in the Mensa Research Journal",
  "Founder & CIO, TetraNoodle Technologies",
];

/* The at-a-glance facts under the definition block.
   Answer engines and skim-readers want the same four things before anything
   else: what it costs, how big a commitment it is, what comes back, and what
   it explicitly is not. Rendered as a <dl> so each label/value pair is a real
   term/definition association rather than two visually adjacent strings. */
const AT_A_GLANCE = [
  { label: "Cost", value: "Free. No credit card required." },
  {
    label: "Scope",
    value: "One repeated business moment, not the whole organization.",
  },
  {
    label: "You receive",
    value: "A seven-field Healthcare Operations Belief Profile.",
  },
  {
    label: "What it is not",
    value: "Not an audit, certification, or clinical advice.",
  },
];

/* Block 02: the fields a Belief Profile may show, stated as a spec, so the
   free offer reads as a working diagnostic-style tool, not a brochure. */
const PROFILE_FIELDS = [
  "the recurring business moment",
  "the current operating response",
  "the legitimate operational friction",
  "a possible operating belief",
  "the cost or unrealized opportunity",
  "the earliest moment to watch",
  "one bounded piece of next evidence",
];

/* Block 03: the narrower question, with the four operating-assumption examples
   the spec lists, kept verbatim in spirit so the objection is met on its own
   terms, not deflected. */
const SKEPTIC_ASSUMPTIONS = [
  "If the information exists somewhere, the right employee should be able to find it.",
  "Because some cases require judgment, the entire workflow must remain manual.",
  "Providing access to AI will create adoption.",
  "Referral growth depends mainly on the sales relationship.",
];

/* Block 04: the one dominant operating moment, a familiar question becomes a
   new manual research project, told as three stage cards, each with a lead
   line and supporting detail. Reads as a sequence, not a wall of one-liners. */
const RECOGNITION_ACTS = [
  {
    label: "The Question",
    lead: "“Why did this result change? What happened with this referral source? Which process are we supposed to follow?”",
    body: "A leader asks something the organization has effectively answered before. The information exists. It always does.",
  },
  {
    label: "The Search",
    lead: "Some is in the EHR. Some in the CRM. Some in finance. Some in one person's head.",
    body: "Operations starts searching. Finance pulls another report. Someone reconciles definitions. An experienced employee fills the gaps.",
  },
  {
    label: "The Reconstruction",
    lead: "Eventually, the organization produces an answer, and it looks like the process worked.",
    body: "But the reasoning, sources, and path stay with the people who rebuilt it. The next familiar question becomes a new investigation.",
  },
];

/* Block 04: the reinforcing loop, rendered as a visible chain so the "it keeps
   repeating" idea lands visually rather than as prose. */
const RECOGNITION_LOOP = [
  "Question appears",
  "several people search",
  "expert fills the gaps",
  "answer is produced",
  "immediate need is resolved",
  "manual reconstruction gets the credit",
  "the next question follows the same path",
];

/* Block 04: the belief the reinforcing loop trains the organization into, and
   the consequences that assumption quietly protects. This is the payoff the
   section builds toward; restored from the approved copy (was dropped in the
   original build). */
const RECOGNITION_CONSEQUENCES = [
  "repeated research",
  "expert interruption",
  "inconsistent interpretation",
  "slow decisions",
  "duplicated work",
  "underused operational history",
  "shallow AI adoption",
];

/* Block 05: the accumulated intelligence that systems can't usually surface. */
const ACCUMULATED_INTELLIGENCE = [
  "Operational records",
  "Referral history",
  "Policies and procedures",
  "Financial information",
  "Survey feedback",
  "Sales activity",
  "Exception-handling knowledge",
  "Staff expertise",
];

/* Block 06: the Business Belief Map, the public mechanism. Five connected
   stages (spec Block 06). */
const MAP_STAGES = [
  {
    title: "The Repeated Business Moment",
    body: (
      <>
        <p>What keeps happening? For example:</p>
        <blockquote>
          A familiar leadership question requires several people to search
          different systems.
        </blockquote>
        <blockquote>
          A routine referral follows the same full manual path as an
          exceptional case.
        </blockquote>
        <blockquote>
          A department wants AI access, but the organization cannot clearly
          define what that role should see.
        </blockquote>
      </>
    ),
  },
  {
    title: "The Current Operating Response",
    body: (
      <>
        <p>What does the organization do next?</p>
        <p>
          Search, escalate, reconcile, re-enter, ask the expert, delay, create
          a workaround, add another approval, then return to the same
          manual path.
        </p>
      </>
    ),
  },
  {
    title: "The Real Friction",
    body: (
      <>
        <p>What legitimate constraints must remain visible?</p>
        <p>
          Data quality, staffing, changing requirements, professional judgment,
          system limits, privacy, security, regulation, unclear ownership,
          incomplete information. The score does not erase these.
        </p>
      </>
    ),
  },
  {
    title: "The Possible Operating Belief",
    body: (
      <>
        <p>What might the organization repeatedly act as though true?</p>
        <blockquote>
          &ldquo;Quality requires every case to follow the expert path.&rdquo;
        </blockquote>
        <blockquote>
          &ldquo;The accounting report should contain the full business
          explanation.&rdquo;
        </blockquote>
        <blockquote>
          &ldquo;AI access must be broad to become useful.&rdquo;
        </blockquote>
        <p>A possible interpretation, not an established fact.</p>
      </>
    ),
  },
  {
    title: "The First Evidence",
    body: (
      <>
        <p>What small, observable result would suggest another reality is possible?</p>
        <p>
          One recurring question answered through an approved, reusable path.
          One document class split into routine and exception handling. One
          department using approved internal AI sources. One provider workflow
          measured before and after a bounded improvement.
        </p>
      </>
    ),
  },
];

/* Block 07: respondent language → pattern extraction, step by step. */
const PROCESS_STEPS = [
  {
    title: "What the Operations Leader Describes",
    body: (
      <blockquote>
        &ldquo;When leadership asks a cross-functional question, several people
        search different systems. We eventually find the answer, but the next
        question starts the whole process again.&rdquo;
      </blockquote>
    ),
  },
  {
    title: "The Repeated Business Moment",
    body: <p>A familiar question becomes a new manual research project.</p>,
  },
  {
    title: "The Current Operating Response",
    body: (
      <p>
        Operations, finance, sales, and experienced staff reconstruct the
        answer from separate sources.
      </p>
    ),
  },
  {
    title: "The Real Friction",
    body: (
      <p>
        Definitions differ. Access is restricted. Source quality varies. Some
        context is tacit. Leadership judgment remains necessary.
      </p>
    ),
  },
  {
    title: "A Possible Operating Belief",
    body: (
      <blockquote>
        &ldquo;If the information exists somewhere, the right employee should be
        able to find and interpret it.&rdquo;
      </blockquote>
    ),
  },
  {
    title: "The Moment to Watch",
    body: (
      <p>
        The first point where a familiar question becomes a fresh
        investigation.
      </p>
    ),
  },
];

/* Block 07: the illustrative Belief Profile panel, shaped like a product
   result. Copy is the spec's worked healthcare-ops example. */
const EXAMPLE_RESULT = [
  {
    label: "Your Repeated Operating Moment",
    body: (
      <p>
        Leadership asks for an answer the organization has effectively produced
        before.
      </p>
    ),
  },
  {
    label: "Your Current Operating Response",
    body: (
      <p>
        Several teams search separate systems, reconcile definitions, and rely
        on experienced employees to rebuild context.
      </p>
    ),
  },
  {
    label: "The Real Friction",
    body: (
      <p>
        The systems were designed for different purposes. Access, definitions,
        data quality, and human interpretation genuinely matter.
      </p>
    ),
  },
  {
    label: "A Possible Operating Belief",
    body: (
      <blockquote className="text-title">
        &ldquo;The information is available because a capable employee can
        eventually reconstruct it.&rdquo;
      </blockquote>
    ),
  },
  {
    label: "What This May Be Costing",
    body: (
      <p>
        Repeated staff research, decision delay, expert interruption,
        inconsistent answers, limited reuse of organizational history.
      </p>
    ),
  },
  {
    label: "The Moment to Watch",
    body: (
      <p>
        When the first response to a familiar question is: &ldquo;Who knows
        where that information is?&rdquo;
      </p>
    ),
  },
  {
    label: "What First Evidence Could Look Like",
    body: (
      <p>
        One approved operational question answered through a repeatable,
        source-grounded process with named ownership and human verification.
      </p>
    ),
  },
];

/* Block 08: the grounded first shift, one visible operational change, not an
   enterprise transformation promise. */
const FIRST_SHIFTS = [
  "A familiar question does not require the same full reconstruction.",
  "A routine document does not travel the same path as a true exception.",
  "A department receives the sources it needs, and not the ones it should not see.",
  "A representative enters one account conversation with approved, relevant intelligence.",
  "A provider completes one referral through a clearer workflow.",
];

/* Block 09: compact credential list. Verify exact approved wording. */
const CREDENTIALS = [
  "Founder and CIO, TetraNoodle Technologies",
  "Creator of AI Merge",
  "Enterprise AI and technology leader",
  "Holder of four patents",
  "Published in the Mensa Research Journal",
];

/* Block 10: the five real operating-example categories the score is built
   around (spec Block 10), the public distillation of the ICP matrix. */
const OPERATING_EXAMPLES = [
  {
    title: "Referral and Document Intake",
    body: "Incoming referrals arrive as variable, multi-page, incomplete, or separately transmitted documents. The challenge is not only extraction, it is what belongs together, what is missing, what is routine, what needs judgment, and what should happen next.",
  },
  {
    title: "Cross-System Business Questions",
    body: "Financial, operational, sales, survey, and administrative information exists across several systems. The organization can answer the question, but the path to the answer stays manual and hard to repeat.",
  },
  {
    title: "Secure Internal AI",
    body: "Different departments need different sources: sales needs approved account intelligence, operations needs procedures, finance needs restricted information. The challenge is not giving everyone access, it is defining governed usefulness.",
  },
  {
    title: "Scheduling and Capacity",
    body: "An open appointment does not always mean a patient can be scheduled. The real decision may involve service requirements, provider fit, referral status, authorization, capacity, urgency, and missing information.",
  },
  {
    title: "Referral Growth",
    body: "A willing provider may still fail to complete the process because the ordering or referral workflow is difficult. The visible problem looks commercial; the operating cause may be partly procedural.",
  },
];

/* Block 11: the comparison, as data.
   This was one run-on paragraph naming seven categories and what each does.
   Every claim is unchanged; only the shape is. A table is the format search
   engines lift for table snippets, the format answer engines quote most
   reliably when a reader asks "how is X different from Y", and the format a
   skimming buyer actually reads. The final row is the differentiator, and is
   styled as such. */
const COMPARISON = [
  {
    approach: "Business-intelligence platform",
    answers: "What happened, from the data your systems already capture.",
  },
  {
    approach: "Workflow system",
    answers: "Where a task currently sits, and what moves it next.",
  },
  {
    approach: "EHR (electronic health record)",
    answers: "What is recorded about clinical and administrative care.",
  },
  {
    approach: "CRM (customer relationship management)",
    answers: "What has happened across an account or referral relationship.",
  },
  {
    approach: "Security assessment",
    answers: "Where technical and organizational risk sits.",
  },
  {
    approach: "Compliance review",
    answers: "Which legal and regulatory obligations apply.",
  },
  {
    approach: "Operational consultant",
    answers: "How an existing process could be redesigned.",
  },
];

const COMPARISON_DIFFERENTIATOR = {
  approach: "Healthcare Operations Belief Score",
  answers:
    "What the organization repeatedly acts as though true when the same operating moment appears.",
};

/* Block 12: the four process steps. */
const HOW_STEPS = [
  {
    title: "Choose One Repeated Business Moment",
    body: "Focus on one situation, a familiar question that requires repeated research, a highly manual referral workflow, a scheduling decision that leaves the system. Not the whole organization.",
  },
  {
    title: "Describe What Happens",
    body: "Answer a short set of guided questions in your own words. No consulting language, no complete data, and no patient-specific information required.",
  },
  {
    title: "Receive Your Belief Profile",
    body: "The repeated business moment, the current response, the real friction, a possible operating belief, the cost or opportunity, the moment to watch, and one piece of next evidence.",
  },
  {
    title: "Decide What Fits",
    body: "Treat the result as a structured operating hypothesis. Review it, correct it, share it with the right stakeholders, refine or reject what does not fit.",
  },
];

/* Block 13: the profile fields, read one more time at the moment of decision. */
const FINAL_DELIVERABLES = [
  "The repeated business moment",
  "The current operating response",
  "The real friction",
  "A possible operating belief",
  "The business cost or opportunity",
  "The moment to watch",
  "The first evidence worth considering",
];

/* Zone A microcopy. The words under every primary CTA carry the artifact spec
   (free, personalized, cost, and the no-PHI instruction), never a caveat.
   "Not an audit" and the deeper disclaimers live in the FAQ. */
const CTA_MICROCOPY =
  "Free · Personalized · No credit card · No patient-specific information required";

/* Full label on tablet/desktop; a shorter label on phones so the pill never
   forces horizontal overflow and stays a comfortable tap target. */
const CTA_LABEL = "Get Your Free Healthcare Operations Belief Score";
const CTA_LABEL_SHORT = "Get Your Free Operations Belief Score";

function ChapterMark({ children }: { children: React.ReactNode }) {
  return (
    <p className="chapter text-eyebrow">
      <span className="chapter-dot" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** Primary CTA + the reassurance line beneath it. Renders a short label on
 *  phones and the full label from the `sm` breakpoint up. Pass an explicit
 *  `label` to override both. */
function CtaBlock({
  location,
  label,
  labelShort,
  microcopy = CTA_MICROCOPY,
  className = "",
}: {
  location: CtaLocation;
  label?: string;
  labelShort?: string;
  microcopy?: string;
  className?: string;
}) {
  const full = label ?? CTA_LABEL;
  const short = labelShort ?? (label ? label : CTA_LABEL_SHORT);
  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Wrapper hosts the ambient light behind the button, see .cta-halo. */}
      <span className="cta-halo w-full sm:w-auto">
        <ScorecardCta
          variant="signal"
          size="lg"
          location={location}
          className="w-full min-h-11 sm:w-auto"
        >
          <span className="sm:hidden">{short}</span>
          <span className="hidden sm:inline">{full}</span>
        </ScorecardCta>
      </span>
      <p className="text-center text-sm text-faint">{microcopy}</p>
    </div>
  );
}

export default function Home() {
  // LCP preload. The hero video's poster frame is the largest element in the
  // initial viewport on desktop, but a `poster` attribute is only discovered
  // once the <video> is parsed, and browsers fetch posters at low priority, so
  // it consistently lost the race to assets that matter less.
  //
  // ReactDOM.preload rather than a literal <link rel="preload">: React hoists a
  // rendered <link> into <head> but ALSO emits its own resource hint for it, so
  // the literal element shipped the same preload twice. This emits exactly one.
  //
  // It is NOT `priority` on a next/image, because the poster belongs to a
  // <video> element and never passes through the next/image pipeline.
  ReactDOM.preload("/video/vsl-b2b-poster.jpg", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <>
      <SiteHeader />
      {/* FAQ, video, HowTo and publication JSON-LD: homepage only, because only
          this page renders the Essential Questions accordion, the VSL, and the
          four-step process they describe. The FAQ entities are generated from
          the same lib/faq.ts array the accordion below renders, so the markup
          and the visible copy cannot drift apart.

          `speakable` points at the At-a-glance block: it is the passage written
          to be read aloud verbatim by a voice assistant. */}
      <PageStructuredData
        name="Free Healthcare Operations Belief Score"
        path={ROUTES.home.path}
        description="See the operating assumption your organization repeatedly acts as though true, built from one business moment you describe. Free, personalized, and not an audit."
        updated={ROUTES.home.updated}
        faqs={toFaqEntries(ESSENTIAL_FAQS)}
        speakableSelectors={["#score-definition", "#at-a-glance-facts"]}
        extraNodes={[videoNode, howToNode, publicationNode]}
      />
      <LandingAnalytics />
      <main id="main" className="relative flex-1">
        {/* Clean marine ground: the only decorative light is the soft bloom
            behind the hero video (.hero-glow), matching the Retargeting page.
            The page-wide ambient-field / page-vignette / spotlight-hero layers
            were removed for that cleaner, flatter canvas. */}

        {/* ================= Block 01 · Hero ================= */}
        <section id="hero" className="relative overflow-hidden">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 pb-18 pt-12 text-center sm:px-8 sm:pt-16">
            <Reveal>
              <p className="cred-chip">
                AI Merge · Free Healthcare Operations Belief Score
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display mt-8">
                Your organization may already have the answers.{" "}
                <span className="text-emphasis">
                  Why does your team still have to hunt for them?
                </span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-body-lg mx-auto mt-7 max-w-2xl text-muted">
                Discover the possible operating assumption shaping how your
                organization moves information, coordinates people, protects
                sensitive data, makes decisions, serves referral partners, and
                adopts AI.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
            <Reveal immediate>
              <VslPlayer />
            </Reveal>
            <Reveal delay={220}>
              {/* Hero CTA shows the full label on every breakpoint (no mobile
                  shortening); the button wraps to two lines on narrow screens. */}
              <CtaBlock
                location="hero"
                label={CTA_LABEL}
                labelShort={CTA_LABEL}
                className="mt-8"
              />
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-3 text-center text-sm text-faint">
                Receive a Healthcare Operations Belief Profile built from the
                business moment you describe · Based on the published AI Merge
                methodology
              </p>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <ul className="mx-auto mt-10 flex w-full max-w-4xl list-none flex-wrap items-center justify-center gap-3 px-5 pb-16 sm:px-8">
              {HERO_CRED_CHIPS.map((chip) => (
                <li key={chip} className="cred-chip">
                  {chip}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ========== Definition + at-a-glance (answer-engine block) ==========
            The hero opens with a question, which is right for conversion and
            useless for extraction: nothing above this point states plainly what
            the thing IS. An assistant asked "what is the Healthcare Operations
            Belief Score" had to infer an answer from marketing copy, and a
            featured snippet had no self-contained paragraph to lift.

            This block supplies one. The <dfn> paragraph is a complete,
            standalone definition that survives being quoted with no surrounding
            context, and the <dl> gives the four facts every skim-reader and
            every answer engine checks first. Both are targeted by the
            `speakable` markup for voice results.

            Rendered as a card on the base ground rather than a full-bleed band,
            so the hero → surface → base rhythm of the existing sections is
            unchanged.

            `immediate` is load-bearing, not cosmetic. .reveal sets opacity:0 and
            only JavaScript adds .is-visible, so without it this block ships as
            hidden to any crawler that does not execute JS — which includes
            GPTBot, ClaudeBot, and CCBot, i.e. precisely the readers this block
            exists to serve. `immediate` puts .is-visible in the server-rendered
            HTML. The block sits at the top of the page and is on screen at load
            anyway, so no entrance animation is lost. */}
        <section
          aria-labelledby="score-definition-heading"
          className="mx-auto w-full max-w-4xl px-5 pb-20 sm:px-8 sm:pb-24"
        >
          <Reveal immediate>
            <div className="rounded-2xl border border-line bg-card p-7 sm:p-9">
              <h2 id="score-definition-heading" className="text-eyebrow text-signal">
                What the Healthcare Operations Belief Score is
              </h2>
              <p id="score-definition" className="text-body-lg mt-4 leading-relaxed text-fg">
                The{" "}
                <dfn className="font-medium not-italic">
                  Healthcare Operations Belief Score
                </dfn>{" "}
                is a free, personalized reflection that names the operating
                assumption a healthcare organization repeatedly acts as though
                true, built from one recurring business moment you describe in
                your own words. It is educational and strategic, not an
                operational, financial, clinical, privacy, security,
                compliance, or legal audit.
              </p>

              {/* gap-px over a bg-line parent draws the grid rules as gaps,
                  so the divider is one element instead of per-cell borders
                  that double up at the seams. */}
              <dl
                id="at-a-glance-facts"
                className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2"
              >
                {AT_A_GLANCE.map((fact) => (
                  <div key={fact.label} className="bg-card px-5 py-4">
                    <dt className="text-eyebrow text-faint">{fact.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* The homepage's only links to the two answer-engine pages.
                  Without these both were reachable from the footer alone,
                  which is the weakest internal-link position on the site. */}
              <p className="mt-6 text-sm text-faint">
                New to this vocabulary? Read the{" "}
                <Link
                  href={LINKS.glossary.href}
                  className="font-medium text-muted underline underline-offset-4 transition-colors hover:text-fg"
                >
                  glossary of belief-mapping terms
                </Link>{" "}
                or the{" "}
                <Link
                  href={LINKS.faq.href}
                  className="font-medium text-muted underline underline-offset-4 transition-colors hover:text-fg"
                >
                  full list of questions and answers
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </section>

        {/* ================= Block 02 · Early product proof =================
            Make the offer feel like a working diagnostic-style tool. Wider,
            two-column: the fields a Profile produces on the left, an on-brand
            Belief Profile card on the right (built in-page, not an ADHD report
            screenshot, so the example is honestly healthcare-ops). bg-surface
            so it alternates against the hero and the base-tone Block 03. */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <SectionViewTracker event="whatyouget_view" />
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
              <div>
                <Reveal>
                  <ChapterMark>What you receive</ChapterMark>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="text-headline mt-5">
                    See the Operating Pattern, Not Just the Symptom
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <p className="text-body-lg mt-6 text-muted">
                    Your Healthcare Operations Belief Profile may show:
                  </p>
                </Reveal>
                <ul className="mt-6 grid list-none gap-3.5">
                  {PROFILE_FIELDS.map((field, i) => (
                    <Reveal as="li" key={field} delay={120 + i * 40}>
                      <div className="flex items-start gap-3">
                        <span className="list-dot mt-2.5 shrink-0" aria-hidden />
                        <p className="text-muted">{field}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
                <Reveal delay={200}>
                  <p className="mt-8 text-sm leading-relaxed text-faint">
                    Built from real healthcare operations patterns across
                    information access, intake, scheduling, finance, governance,
                    sales, and growth.
                  </p>
                </Reveal>
              </div>

              {/* On-brand Belief Profile card, an honest, healthcare-ops
                  product mock built in-page (labeled illustrative). Replaces
                  the ADHD-specific report screenshot. */}
              <Reveal delay={140}>
                <figure className="vsl-frame relative overflow-hidden rounded-2xl bg-card">
                  <div className="flex items-center justify-between border-b border-line px-6 py-4">
                    <span className="text-eyebrow text-faint">
                      Belief Profile
                    </span>
                    <span className="cred-chip !py-1.5 !text-xs">
                      Illustrative
                    </span>
                  </div>
                  <div className="space-y-5 px-6 py-6">
                    <div>
                      <p className="text-eyebrow text-signal">
                        The Recurring Business Moment
                      </p>
                      <p className="mt-1.5 text-fg">
                        A familiar leadership question becomes a new manual
                        research project.
                      </p>
                    </div>
                    <div className="hairline" />
                    <div>
                      <p className="text-eyebrow text-signal">
                        A Possible Operating Belief
                      </p>
                      <p className="mt-1.5 text-muted">
                        &ldquo;The information is available because a capable
                        employee can eventually reconstruct it.&rdquo;
                      </p>
                    </div>
                    <div className="hairline" />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-line bg-surface-2 px-4 py-3">
                        <p className="text-eyebrow text-faint">Moment to watch</p>
                        <p className="mt-1 text-sm text-muted">
                          &ldquo;Who knows where that information is?&rdquo;
                        </p>
                      </div>
                      <div className="rounded-xl border border-line bg-surface-2 px-4 py-3">
                        <p className="text-eyebrow text-faint">First evidence</p>
                        <p className="mt-1 text-sm text-muted">
                          One question answered through a reusable, traceable
                          path.
                        </p>
                      </div>
                    </div>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= Block 03 · Silent skepticism =================
            Reading-width narrative, but the assumption examples open out to a
            two-column grid so the block isn't a single narrow column top to
            bottom. */}
        <section className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <ChapterMark>Before you scroll past</ChapterMark>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-headline mt-5">You May Already Be Thinking:</h2>
            </Reveal>
            <div className="text-body-lg mt-8 space-y-5 text-muted">
              <Reveal>
                <blockquote className="border-l-2 border-line pl-5 text-fg">
                  &ldquo;We already know where the problems are.&rdquo;
                </blockquote>
              </Reveal>
              <Reveal delay={40}>
                <p>Or:</p>
              </Reveal>
              <Reveal delay={60}>
                <blockquote className="border-l-2 border-line pl-5 text-fg">
                  &ldquo;This is a systems, staffing, or data issue, not a
                  belief issue.&rdquo;
                </blockquote>
              </Reveal>
              <Reveal delay={100}>
                <p>That may be true.</p>
              </Reveal>
              <Reveal delay={120}>
                <p>
                  The Healthcare Operations Belief Score is not asking you to
                  replace a technical explanation with a psychological one.
                  Systems may be fragmented. Capacity may be limited. Security,
                  privacy, clinical, financial, and compliance constraints may
                  all be real.
                </p>
              </Reveal>
            </div>
            <Reveal delay={160}>
              <p className="text-headline mt-9">
                <span className="text-emphasis">
                  Inside those real constraints, what assumption does the
                  organization repeatedly act as though true?
                </span>
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-body-lg mt-8 text-muted">For example:</p>
            </Reveal>
          </div>
          <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2">
            {SKEPTIC_ASSUMPTIONS.map((line, i) => (
              <Reveal as="li" key={line} delay={i * 50}>
                <blockquote className="liftable flex h-full items-start gap-3 rounded-2xl border border-line bg-card px-5 py-5 text-muted">
                  <span className="mt-1 shrink-0 font-serif text-2xl leading-none text-signal" aria-hidden>
                    &ldquo;
                  </span>
                  <span>{line}&rdquo;</span>
                </blockquote>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={240}>
            <p className="text-body-lg mx-auto mt-9 max-w-2xl font-medium text-fg">
              The result is a hypothesis to examine, not a verdict about
              the organization.
            </p>
          </Reveal>
        </section>

        {/* ============ Block 04 · Recognition and revelation ============ */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Reveal>
                <p className="chapter justify-center text-eyebrow">
                  <span className="chapter-dot" aria-hidden />
                  <span>Sound familiar</span>
                </p>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  The Question Has Been Answered Before
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-body-lg mt-6 text-muted">
                  Watch one familiar moment turn into a fresh research project,
                  the same way it does every time.
                </p>
              </Reveal>
            </div>

            {/* Three stage cards with connecting arrows: a sequence, not a wall
                of one-liners. Arrows point down on mobile, right on desktop. */}
            <ol className="mt-14 grid list-none gap-4 md:grid-cols-3 md:gap-5">
              {RECOGNITION_ACTS.map((act, i) => (
                <Reveal as="li" key={act.label} delay={i * 90} className="relative">
                  <div className="liftable flex h-full flex-col rounded-2xl border border-line bg-card p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-xs font-semibold text-signal">
                        {i + 1}
                      </span>
                      <span className="text-eyebrow text-signal">{act.label}</span>
                    </div>
                    <p className="text-title mt-5">{act.lead}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {act.body}
                    </p>
                  </div>
                  {/* Connector: chevron between cards. */}
                  {i < RECOGNITION_ACTS.length - 1 && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-full z-10 -translate-x-1/2 translate-y-1 text-signal md:left-full md:top-1/2 md:-translate-x-1 md:-translate-y-1/2 md:translate-y-0"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="rotate-90 md:rotate-0">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </Reveal>
              ))}
            </ol>

            {/* The reinforcing loop, made visible. */}
            <Reveal delay={120}>
              <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-line bg-card p-7 sm:p-9">
                <p className="text-eyebrow text-faint">The reinforcing loop</p>
                <p className="loop-chain mt-4 text-lg sm:text-xl">
                  {RECOGNITION_LOOP.map((step, i) => (
                    <span key={step} className="!text-fg">
                      {step}
                      {i < RECOGNITION_LOOP.length - 1 && (
                        <span aria-hidden className="text-signal"> &rarr; </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>

            {/* The belief the loop trains, then the consequences it protects.
                Restored from the approved copy (the section's payoff). */}
            <Reveal delay={130}>
              <div className="mx-auto mt-14 max-w-3xl">
                <p className="text-body-lg text-muted">
                  The organization may gradually begin acting as though:
                </p>
                <blockquote className="text-title mt-4 border-l-2 border-signal pl-6">
                  &ldquo;The information is available because a capable person
                  can eventually find it.&rdquo;
                </blockquote>
                <p className="text-body-lg mt-8 text-muted">
                  That assumption may protect continuity in the short term. It
                  may also reinforce:
                </p>
                <ul className="mt-5 flex list-none flex-wrap gap-2.5">
                  {RECOGNITION_CONSEQUENCES.map((line) => (
                    <li key={line}>
                      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 text-sm text-muted">
                        <span className="list-dot shrink-0" aria-hidden />
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="text-headline mx-auto mt-14 max-w-3xl text-center">
                The organization may not have an information problem.{" "}
                <span className="text-emphasis">
                  It may have a problem turning stored information into usable
                  intelligence at the moment of work.
                </span>
              </p>
            </Reveal>

            <Reveal delay={180}>
              <CtaBlock location="recognition" className="mt-12" />
            </Reveal>
          </div>
        </section>

        {/* ============ Block 05 · Why this is possible now ============
            Two columns: the "why now" narrative on the left, the accumulated
            intelligence as a tag cluster on the right, wider and more visual
            than a single reading column. */}
        <section className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <Reveal>
                <ChapterMark>Why now</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  Your Organization Has More Intelligence Than Its Systems Can
                  Usually Show
                </h2>
              </Reveal>
              <div className="text-body-lg mt-7 space-y-4 text-muted">
                <Reveal delay={100}>
                  <p>
                    Making years of accumulated intelligence usable once required
                    a large integration project, a specialized reporting team, or
                    repeated manual reconstruction.
                  </p>
                </Reveal>
                <Reveal delay={140}>
                  <p>
                    New AI and retrieval capabilities can make a smaller starting
                    point possible: one approved question, one source set, one
                    department, one workflow, one carefully governed proof.
                  </p>
                </Reveal>
                {/* Liability-limiting lines from the approved copy (restored). */}
                <Reveal delay={160}>
                  <p>The technology does not decide what is true.</p>
                </Reveal>
                <Reveal delay={180}>
                  <p>It does not replace accountable judgment.</p>
                </Reveal>
                <Reveal delay={200}>
                  <p>
                    It does not remove privacy, security, financial, clinical, or
                    compliance obligations.
                  </p>
                </Reveal>
              </div>
              <Reveal delay={180}>
                <div className="text-title mt-10 space-y-3 border-l-2 border-signal pl-6 leading-relaxed">
                  <p>Technology can help organize approved intelligence.</p>
                  <p className="text-emphasis">
                    People remain accountable for interpretation and action.
                  </p>
                  <p>A bounded first proof creates the evidence that matters.</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-card p-7 sm:p-8">
                <p className="text-eyebrow text-faint">
                  Intelligence you already hold
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Years of it, rarely surfaced at the moment of work:
                </p>
                <ul className="mt-6 flex list-none flex-wrap gap-2.5">
                  {ACCUMULATED_INTELLIGENCE.map((line, i) => (
                    <Reveal as="li" key={line} delay={140 + i * 40}>
                      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3.5 py-2 text-sm font-medium text-fg">
                        <span className="list-dot shrink-0" aria-hidden />
                        {line}
                      </span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ Block 06 · The Business Belief Map ============ */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Reveal>
                <ChapterMark>The mechanism</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  Your Score Creates a Business Belief Map
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="text-body-lg mt-6 text-muted">
                  The score focuses on one healthcare operations moment that
                  matters now. Not the entire organization, one repeated
                  business situation, broken into five connected stages.
                </p>
              </Reveal>
            </div>

            <ol className="mt-14 grid list-none gap-5 md:grid-cols-2 xl:grid-cols-5">
              {MAP_STAGES.map((stage, i) => (
                <Reveal as="li" key={stage.title} delay={i * 60}>
                  <div className="liftable flex h-full flex-col rounded-2xl border border-line bg-card p-7">
                    <span className="text-eyebrow text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-title mt-3">{stage.title}</h3>
                    <div className="map-stage-body mt-4 space-y-3 text-sm leading-relaxed text-muted">
                      {stage.body}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={120}>
              <CtaBlock location="mechanism" className="mt-14" />
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-4 text-center text-sm text-faint">
                One business moment · One personalized profile · One possible
                first-proof direction
              </p>
            </Reveal>
          </div>
        </section>

        {/* ====== Block 07 · Process demonstration + example profile ====== */}
        <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <ChapterMark>From your words to your profile</ChapterMark>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-headline mt-5">
                See How the Healthcare Operations Belief Score Works
              </h2>
            </Reveal>
          </div>

          {/* The guided reflection interface. TODO(launch): replace with the
              real Healthcare Operations score interface; the current capture is
              from the live AI Merge assessment and is labeled illustrative. */}
          <Reveal delay={100}>
            <figure className="mx-auto mt-12 max-w-4xl">
              <div className="media-frame overflow-hidden rounded-2xl">
                <Image
                  src="/take/question.png"
                  alt="The guided reflection interface: a question asking you to describe a specific operating moment in your own words, with a free-text answer box"
                  width={1888}
                  height={906}
                  className="w-full"
                  sizes="(min-width: 1024px) 896px, 100vw"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-faint">
                Illustrative product interface: you answer a short set of guided
                questions in your own words, no patient-specific
                information.
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Process: respondent language becomes the profile, step by step. */}
            <ol className="relative list-none space-y-0">
              {PROCESS_STEPS.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 50}>
                  <div className="relative flex gap-5 pb-8 last:pb-0">
                    <div className="flex flex-col items-center">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-card text-xs font-semibold text-signal">
                        {i + 1}
                      </span>
                      {i < PROCESS_STEPS.length - 1 && (
                        <span
                          className="mt-1 w-px flex-1 bg-line"
                          aria-hidden
                        />
                      )}
                    </div>
                    <div className="min-w-0 pb-1">
                      <h3 className="text-title">{step.title}</h3>
                      <div className="map-stage-body mt-2 space-y-2 leading-relaxed text-muted">
                        {step.body}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            {/* Illustrative Belief Profile panel, shaped like the live result. */}
            <Reveal delay={100}>
              <div className="relative rounded-2xl border border-line bg-card p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-title">
                    Example Healthcare Operations Belief Profile
                  </h3>
                  <span className="cred-chip shrink-0">
                    Illustrative example
                  </span>
                </div>
                <dl className="mt-8 space-y-6 border-t border-line pt-7">
                  {EXAMPLE_RESULT.map((row) => (
                    <div
                      key={row.label}
                      className="border-t border-line pt-5 first:border-t-0 first:pt-0"
                    >
                      <dt className="text-eyebrow text-signal">{row.label}</dt>
                      <dd className="map-stage-body mt-2 leading-relaxed text-muted">
                        {row.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-2xl text-center">
            <Reveal>
              <p className="text-title">
                Your actual profile will be built from the business moment you
                describe.
              </p>
            </Reveal>
            <Reveal delay={60}>
              <p className="text-body-lg mt-5 text-muted">
                The example above does not predict your result. The score offers
                an operating hypothesis for you to examine, correct, refine,
                share, or reject.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <CtaBlock location="example_profile" className="mt-10" />
            </Reveal>
          </div>
        </section>

        {/* ============== Block 08 · What becomes possible ==============
            Wider, with the five concrete first-shifts as a card grid so the
            "smaller first shift" reads as tangible, not a bullet list. */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Reveal>
                <ChapterMark>What becomes possible</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  The Goal Is Not to Transform the Entire Organization Overnight
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-body-lg mt-6 text-muted">
                  The systems may remain. The staffing constraint may remain.
                  Professional judgment may remain essential.{" "}
                  <span className="font-medium text-fg">
                    The first shift is smaller.
                  </span>
                </p>
              </Reveal>
            </div>

            <ul className="mt-12 grid list-none gap-4 sm:grid-cols-2">
              {FIRST_SHIFTS.map((line, i) => (
                <Reveal as="li" key={line} delay={i * 60}>
                  <div className="liftable flex h-full items-start gap-4 rounded-2xl border border-line bg-card p-6">
                    <span className="text-eyebrow mt-0.5 shrink-0 text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed text-muted">{line}</span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <div className="mx-auto mt-14 max-w-2xl text-center">
              <Reveal delay={160}>
                <p className="text-body-lg text-muted">
                  One bounded change does not make the organization &ldquo;AI
                  transformed.&rdquo; It creates something more useful:
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-headline mt-6">
                  <span className="text-emphasis">
                    Evidence that the organization can make its own intelligence
                    more available, governed, and reusable.
                  </span>
                </p>
              </Reveal>
              <Reveal delay={240}>
                <p className="text-body-lg mt-6 text-muted">
                  That evidence can then determine what deserves expansion.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==== Block 09 · Founder, methodology, and credibility ==== */}
        <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/manuj/closeup.jpg"
                  alt="Manuj Aggarwal, creator of AI Merge"
                  width={1400}
                  height={1867}
                  sizes="(min-width: 1024px) 430px, 100vw"
                  className="h-96 w-full object-cover object-top lg:h-136"
                />
              </div>
            </Reveal>

            <div className="min-w-0">
              <Reveal>
                <ChapterMark>The person behind it</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">Why I Created AI Merge</h2>
              </Reveal>
              <Reveal delay={100}>
                <blockquote className="text-emphasis mt-7 text-xl leading-relaxed">
                  &ldquo;Organizations rarely fail because nobody inside them
                  knows the answer. More often, the answer is fragmented.&rdquo;
                </blockquote>
              </Reveal>
              <div className="text-body-lg mt-7 space-y-4 text-muted">
                <Reveal>
                  <p>
                    One part lives in a system. One part lives in a process. One
                    part lives in the judgment of experienced people. One part is
                    understood by leadership but difficult to transfer.
                  </p>
                </Reveal>
                <Reveal delay={40}>
                  <p>
                    I spent years building AI and enterprise systems and
                    repeatedly saw the same limitation: technology could store
                    more information, move it faster, and automate parts of the
                    workflow, but it did not automatically make the
                    organization more intelligent.
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <p>
                    That required something else: making approved intelligence
                    accessible, preserving human judgment, aligning people around
                    the work, designing clear boundaries, and turning one
                    successful use case into organizational capability.{" "}
                    <span className="font-medium text-fg">AI Merge</span> was
                    created to connect those layers, not to make
                    technology the authority, but to help organizations use AI
                    while strengthening the human and collective intelligence
                    that gives the technology meaning.
                  </p>
                </Reveal>
              </div>
              <Reveal delay={140}>
                <p className="mt-6 font-medium text-fg">Manuj Aggarwal</p>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-10 rounded-2xl border border-line bg-card p-7">
                  <p className="text-eyebrow text-faint">About the Creator</p>
                  <ul className="mt-4 grid list-none gap-2.5 sm:grid-cols-2">
                    {CREDENTIALS.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-sm text-muted">
                        <span className="list-dot mt-1.5 shrink-0" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                  {/* TODO(launch): verify exact approved wording for patent
                      count, Mensa publication, and enterprise relationships. */}
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={100}>
            <div className="mt-16">
              <p className="text-eyebrow text-center text-faint">
                Professional Experience Behind AI Merge
              </p>
              <ul className="mt-8 flex list-none flex-wrap items-center justify-center gap-x-12 gap-y-6">
                {TRUST_LOGOS.map((logo) => (
                  <li
                    key={logo.alt}
                    className="relative h-9 w-24 opacity-60 grayscale sm:h-10 sm:w-28"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="(min-width: 640px) 112px, 96px"
                      className="object-contain"
                    />
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-faint">
                Organizations shown reflect prior professional experience by
                Manuj Aggarwal and do not imply endorsement of AI Merge, the
                Healthcare Operations Belief Score, TetraNoodle Technologies, or
                this offer.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ========= Block 10 · Evidence and operating examples ========= */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Reveal>
                <ChapterMark>Built around real moments</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  Built Around Real Healthcare Operations Moments
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-body-lg mt-6 text-muted">
                  The score is informed by recurring patterns seen in real
                  operational work.
                </p>
              </Reveal>
            </div>

            <ul className="mt-12 grid list-none gap-5 md:grid-cols-2">
              {OPERATING_EXAMPLES.map((ex, i) => (
                <Reveal as="li" key={ex.title} delay={i * 60}>
                  <div className="liftable flex h-full flex-col rounded-2xl border border-line bg-card p-8">
                    <div className="flex items-center gap-2">
                      <span className="list-dot shrink-0" aria-hidden />
                      <h3 className="text-title">{ex.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {ex.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            {/* Participant proof: the AI Merge video reel (same component and
                clips as the ADHD reference). Framed honestly for B2B, these
                reflect the broader AI Merge experience, not the free score, and
                one account is never category-wide validation. */}
            <div className="mt-20 border-t border-line pt-16">
              <div className="mx-auto max-w-2xl text-center">
                <Reveal>
                  <p className="chapter justify-center text-eyebrow">
                    <span className="chapter-dot" aria-hidden />
                    <span>In their words</span>
                  </p>
                </Reveal>
                <Reveal delay={60}>
                  <h2 className="text-headline mt-5">
                    What People Have Noticed Working With AI Merge
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <p className="text-body-lg mt-5 text-muted">
                    Experiences reported by AI Merge participants, in their own
                    words. Tap any clip to listen.
                  </p>
                </Reveal>
              </div>
              <Reveal immediate>
                <div className="mt-10">
                  <TestimonialReel />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-faint">
                  Individual experiences vary. These accounts reflect the broader
                  AI Merge experience, not the free Healthcare Operations Belief
                  Score, and do not guarantee that another organization will
                  experience the same result. Approved operating and buyer proof
                  is added here as each item is sourced, permissioned, and
                  verified.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==== Block 11 · What this is, and what it is not ====
            Widened from max-w-2xl to max-w-4xl to give the comparison table
            room; the prose around it keeps its 2xl reading measure. */}
        <section className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <ChapterMark>Keep what works</ChapterMark>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-headline mt-5">
                This Is Not Another Generic AI Readiness Assessment
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-body-lg mt-9 text-muted">
                Each of these answers a real question, and the score replaces
                none of them.
              </p>
            </Reveal>
          </div>

          {/* Horizontal scroll is confined to this wrapper so the page body
              never scrolls sideways on a phone. */}
          <Reveal delay={100}>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-125 border-collapse text-left">
                <caption className="sr-only">
                  What each approach answers, compared with the Healthcare
                  Operations Belief Score
                </caption>
                <thead>
                  <tr className="bg-surface-2">
                    <th
                      scope="col"
                      className="text-eyebrow border-b border-line px-5 py-3.5 text-faint"
                    >
                      Approach
                    </th>
                    <th
                      scope="col"
                      className="text-eyebrow border-b border-line px-5 py-3.5 text-faint"
                    >
                      What it answers
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.approach} className="bg-card">
                      {/* scope="row" so a screen reader announces the approach
                          name before each cell in the row. */}
                      <th
                        scope="row"
                        className="border-b border-line px-5 py-4 align-top font-medium text-fg"
                      >
                        {row.approach}
                      </th>
                      <td className="border-b border-line px-5 py-4 align-top text-sm leading-relaxed text-muted">
                        {row.answers}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-surface-2">
                    <th
                      scope="row"
                      className="px-5 py-5 align-top font-medium text-signal"
                    >
                      {COMPARISON_DIFFERENTIATOR.approach}
                    </th>
                    <td className="px-5 py-5 align-top leading-relaxed text-fg">
                      {COMPARISON_DIFFERENTIATOR.answers}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Prose returns to the 2xl reading measure below the table. */}
          <div className="mx-auto max-w-2xl">
            <div className="text-body-lg mt-10 space-y-4 text-muted">
              <Reveal delay={40}>
                <p className="text-fg">Keep what works.</p>
              </Reveal>
              <Reveal delay={80}>
                <p>
                  The Healthcare Operations Belief Score examines a different
                  layer:
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <p className="text-headline mt-9">
                <span className="text-emphasis">
                  What does the organization repeatedly act as though true when
                  the same operating moment appears?
                </span>
              </p>
            </Reveal>
            <div className="text-body-lg mt-9 space-y-4 text-muted">
              <Reveal>
                <p>
                  It does not certify that the organization is ready for AI. It
                  does not diagnose the culture. It does not replace an
                  operational audit. It does not recommend autonomous clinical
                  decisions. It does not determine HIPAA compliance. It does not
                  assign blame to staff or leadership.
                </p>
              </Reveal>
              <Reveal delay={60}>
                <p>
                  It helps make one operating assumption visible enough to
                  examine, and one bounded evidence opportunity easier to
                  identify.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===== Block 12 · How it works + essential questions ===== */}
        <section className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Reveal>
                <ChapterMark>The process</ChapterMark>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="text-headline mt-5">
                  How the Healthcare Operations Belief Score Works
                </h2>
              </Reveal>
            </div>

            <ol className="mt-12 grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_STEPS.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 60}>
                  <div className="liftable h-full rounded-2xl border border-line bg-card p-7">
                    <span className="text-eyebrow text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-title mt-3">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={100}>
              <p className="mx-auto mt-8 max-w-xl text-center text-body-lg text-muted">
                The score supports thinking. It does not replace accountable
                organizational judgment.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <CtaBlock location="how_it_works" className="mt-10" />
            </Reveal>

            {/* Essential questions: closed by default, one open at a time
                (native exclusive accordion via the shared name attribute).
                Every categorical disclaimer lives here, including "not an
                audit," the no-PHI instruction, and the deeper governance
                accordion. */}
            <div className="mx-auto mt-20 max-w-2xl">
              <Reveal>
                <h2 className="text-headline text-center">
                  Essential Questions
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <div className="mt-10">
                  {/* Rendered from lib/faq.ts, which is also what generates the
                      FAQPage JSON-LD at the top of this page. The eight answers
                      used to be duplicated as JSX here and as strings in the
                      structured data with nothing keeping them in sync; Google
                      treats FAQ markup that diverges from visible content as
                      spam, so the duplication was a live risk, not a tidiness
                      issue. One array, two consumers, no drift.
                      TODO(launch): confirm the live form does not request or
                      require PHI; add technical safeguards and in-product
                      warnings. */}
                  {ESSENTIAL_FAQS.map((faq) => (
                    <FaqItem key={faq.q} question={faq.q}>
                      {faq.a.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </FaqItem>
                  ))}

                  <FaqItem question="View privacy, technology, research, and governance details">
                    {/* h4: the <summary> above is now an h3, so these subheads
                        sit one level below it. */}
                    <h4 className="text-title">Privacy and Data</h4>
                    {/* TODO(launch): verify and disclose information collected,
                        lawful/operational purpose, storage, retention, human
                        review, vendors/subprocessors, model-training policy,
                        access/deletion, marketing consent, and jurisdiction. */}
                    <p>
                      Before publication, the published policy discloses what is
                      collected, its purpose, storage, retention, human review,
                      vendors and subprocessors, model-training policy, access
                      and deletion procedures, marketing-follow-up consent, and
                      jurisdiction.
                    </p>

                    <h4 className="text-title">Technology</h4>
                    <p>
                      The system uses information supplied by the respondent to
                      help organize the business moment, the current response,
                      the friction, the possible operating assumption, the
                      consequence, and the next evidence.
                    </p>
                    <p>
                      It does not independently access EHRs, financial systems,
                      email, CRM, employee systems, patient records, or internal
                      company files, unless a later, separately approved
                      implementation explicitly provides governed access.
                    </p>

                    <h4 className="text-title">Research and Methodology</h4>
                    <p>
                      The AI Merge methodology combines established concepts from
                      learning, expectations, behavioral reinforcement,
                      identity, human performance, decision-making,
                      organizational systems, and AI-supported pattern analysis.
                      It should be treated as a strategic reflection tool unless
                      direct validation research establishes stronger claims.
                    </p>

                    <h4 className="text-title">Governance</h4>
                    <p>
                      A free score does not authorize system access, AI
                      deployment, workflow automation, data transfer, vendor
                      selection, employee monitoring, clinical use, or financial
                      action. Those require separate organizational review and
                      approval.
                    </p>
                  </FaqItem>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= Block 13 · Final CTA ================= */}
        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-2xl px-5 py-24 text-center sm:px-8 sm:py-32">
            <Reveal>
              <h2 className="text-display">
                You already know where the same operating friction keeps
                appearing.{" "}
                <span className="text-emphasis">
                  Now see what the organization may be repeatedly acting as
                  though true.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-body-lg mt-8 text-muted">
                Choose one healthcare operations moment. Describe what happens.
                Receive your personalized{" "}
                <span className="font-medium text-fg">
                  Healthcare Operations Belief Profile
                </span>{" "}
                showing:
              </p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="mx-auto mt-8 grid max-w-xl list-none gap-3 text-left">
                {FINAL_DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="list-dot mt-2.5 shrink-0" aria-hidden />
                    <span className="text-body-lg text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={160}>
              <CtaBlock location="final" className="mt-10" />
            </Reveal>
            <Reveal delay={220}>
              <p className="mx-auto mt-10 max-w-md text-sm leading-relaxed text-faint">
                Your profile is a starting point for organizational inquiry. Not
                a final statement about the business.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      {/* Block 14 lives in SiteFooter. */}
      <SiteFooter />
      <MobileStickyCta />
    </>
  );
}
