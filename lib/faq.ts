// Canonical FAQ copy.
//
// Why this is data and not JSX: the eight essential answers previously existed
// TWICE, once as JSX in app/page.tsx and once as strings in the FAQPage
// JSON-LD. Nothing kept them in sync. Google treats FAQ markup that diverges
// from visible page content as spam, and an answer engine that quotes a
// sentence a reader cannot find on the page learns to distrust the domain.
// Rendering the accordion AND generating the markup from this one array makes
// divergence structurally impossible.
//
// Writing rules for every entry here, tuned for answer engines:
// - The first paragraph must stand alone as a complete answer. It is what gets
//   lifted into an AI Overview, a featured snippet, or a voice result, with no
//   surrounding context to lean on.
// - Lead with the verdict ("No.", "Yes.") where the question is a yes/no.
// - Name entities explicitly instead of using pronouns ("the score", not "it")
//   so a quoted fragment stays unambiguous.

export type Faq = {
  q: string;
  /** Paragraphs. The first must be a self-contained direct answer. */
  a: string[];
};

export type FaqGroup = {
  heading: string;
  /** Short lede under the group heading on /faq. */
  intro: string;
  faqs: Faq[];
};

/** Flatten to the {question, answer} shape the FAQPage JSON-LD builder wants. */
export const toFaqEntries = (faqs: Faq[]) =>
  faqs.map((f) => ({ question: f.q, answer: f.a.join(" ") }));

/**
 * The eight questions rendered in the homepage "Essential Questions"
 * accordion. These are the categorical disclaimers, so their wording is
 * deliberately conservative and is repeated verbatim on /faq: an assistant
 * that finds two different answers to "is this an audit" on one domain has to
 * pick one, and may pick the looser one.
 */
export const ESSENTIAL_FAQS: Faq[] = [
  {
    q: "What is a “business belief”?",
    a: [
      "A business belief is a possible operating assumption an organization repeatedly acts as though true. It is not a private thought and not a psychological trait.",
      "A business belief is visible through workflow design, ownership, escalation paths, incentives, system configuration, repeated decisions, approval patterns, and leadership behavior. The Healthcare Operations Belief Score treats that assumption as a hypothesis, not an established fact.",
    ],
  },
  {
    q: "Does the score claim belief causes the operational problem?",
    a: [
      "No. Healthcare operations conditions may result from staffing, software, data quality, regulation, privacy, security, financing, external vendors, changing demand, professional judgment, unclear ownership, or genuine capacity limitations.",
      "The Healthcare Operations Belief Score examines one possible assumption operating inside those realities. It does not replace a technical or operational explanation.",
    ],
  },
  {
    q: "Is this an operational, financial, security, compliance, or clinical audit?",
    a: [
      "No. The Healthcare Operations Belief Score is an educational and strategic reflection tool.",
      "It does not certify operational performance, financial accuracy, cybersecurity, privacy, HIPAA compliance, legal compliance, clinical safety, or AI readiness. Qualified specialists should be involved where those judgments are required.",
    ],
  },
  {
    q: "Can one person accurately score the whole organization?",
    a: [
      "No. No single respondent represents the complete organization. The result reflects the perspective and operating moment described by the person completing it.",
      "It may be useful as a conversation starter, an executive hypothesis, a discovery input, or an initial route toward a bounded proof. It should not be treated as a complete organizational diagnosis.",
    ],
  },
  {
    q: "Should we enter patient, employee, financial, or other sensitive information?",
    a: [
      "No. No patient-specific information is required. Do not enter names, dates of birth, medical-record numbers, identifiable clinical details, account credentials, restricted financial records, or confidential employee information.",
      "Describe the operating pattern without exposing protected information.",
    ],
  },
  {
    q: "Is AI deciding what is true about the organization?",
    a: [
      "No. Technology helps organize the information the respondent chooses to provide, and may identify relationships across events, responses, decisions, friction, consequences, and repeated language.",
      "The system suggests a possible operating pattern and belief for review. People remain responsible for determining what is accurate and what action is appropriate.",
    ],
  },
  {
    q: "What if the profile feels inaccurate?",
    a: [
      "Treat it as a hypothesis. Keep what fits, and correct, refine, or reject what does not.",
      "Where the issue matters commercially or operationally, compare the result with another stakeholder, actual workflow evidence, system data, source documents, or qualified professional review.",
    ],
  },
  {
    q: "Is the complete profile really free?",
    a: [
      "Yes. You receive the complete Healthcare Operations Belief Profile before any paid offer is presented, and no credit card is required.",
      "Afterward, you may be offered an optional Healthcare Operations Belief Action Blueprint designed to help define the earliest intervention point, a bounded first-proof opportunity, the necessary stakeholders, governance requirements, and an initial evidence plan. The paid next step is optional.",
    ],
  },
];

/**
 * Additional questions published only on /faq. These are the "People Also Ask"
 * shaped queries the doorway page never answers in a quotable form: what the
 * thing IS, who it is for, how it differs from the four categories buyers
 * confuse it with, and what happens next.
 *
 * Every claim below is drawn from copy already approved elsewhere in this
 * repository (the landing page blocks, llms.txt, or the legal pages). Nothing
 * here invents a duration, a price, a statistic, or a capability.
 */
export const FAQ_GROUPS: FaqGroup[] = [
  {
    heading: "The basics",
    intro:
      "What the Healthcare Operations Belief Score is, who it is for, and what you receive.",
    faqs: [
      {
        q: "What is the Healthcare Operations Belief Score?",
        a: [
          "The Healthcare Operations Belief Score is a free, personalized reflection that names the operating assumption a healthcare organization repeatedly acts as though true, built from one recurring business moment a leader describes in their own words.",
          "It returns a Healthcare Operations Belief Profile containing seven fields: the repeated business moment, the current operating response, the real friction, a possible operating belief, the business cost or opportunity, the moment to watch, and the first evidence worth considering.",
          "It is educational and strategic. It is not an operational, financial, clinical, privacy, security, compliance, or legal audit, and it is not an AI-readiness certification.",
        ],
      },
      {
        q: "Who is the Healthcare Operations Belief Score for?",
        a: [
          "The score is built for healthcare operations leaders: CEOs and owners, COOs and operations leaders, patient-access and intake leaders, finance and revenue-cycle leaders, CIO, IT, privacy, security, and AI sponsors, and sales and provider-integration leaders.",
          "It is designed for a leader who can describe one recurring operating moment from direct experience. It does not require a data analyst, a project team, or executive sponsorship to complete.",
        ],
      },
      {
        q: "What do I receive at the end?",
        a: [
          "You receive a Healthcare Operations Belief Profile: the repeated business moment, the current operating response, the real friction, a possible operating belief, the business cost or opportunity, the moment to watch, and one bounded piece of next evidence.",
          "The profile is a structured operating hypothesis meant to be reviewed, corrected, shared with the right stakeholders, and refined or rejected where it does not fit.",
        ],
      },
      {
        q: "Do I need to prepare data or reports beforehand?",
        a: [
          "No. The score is a short guided reflection answered in your own words. It requires no consulting language, no complete data set, no reports, and no patient-specific information.",
          "You choose one situation you already know well, such as a familiar question that requires repeated research, a highly manual referral workflow, or a scheduling decision that leaves the system.",
        ],
      },
      {
        q: "Can I complete it for one department rather than the whole organization?",
        a: [
          "Yes, and that is the intended use. The score deliberately focuses on one repeated business moment rather than the entire organization.",
          "A narrower scope produces a more useful profile, because a single moment can be described precisely enough to identify a bounded first proof.",
        ],
      },
    ],
  },
  {
    heading: "How it compares",
    intro:
      "The four categories the Healthcare Operations Belief Score is most often confused with, and how it differs from each.",
    faqs: [
      {
        q: "How is this different from an AI readiness assessment?",
        a: [
          "An AI readiness assessment scores your organization's preparedness against a maturity model and produces a rating. The Healthcare Operations Belief Score does neither.",
          "The score does not certify that an organization is ready for AI. It examines one operating assumption visible in how work already happens, and identifies one bounded piece of evidence worth gathering. There is no maturity level, no benchmark, and no certification.",
        ],
      },
      {
        q: "How is this different from an operational audit or a consulting engagement?",
        a: [
          "An audit evaluates performance against a standard and produces findings. A consulting engagement redesigns a process. The Healthcare Operations Belief Score does neither, and it is not a substitute for either.",
          "The score is a free reflection completed by one person about one moment, producing a hypothesis rather than findings. It carries no engagement, no site visit, no document review, and no professional opinion.",
        ],
      },
      {
        q: "How is this different from a business intelligence dashboard?",
        a: [
          "A business-intelligence platform reports what happened, using data your systems already capture. The Healthcare Operations Belief Score examines what the organization repeatedly acts as though true when the same operating moment appears.",
          "The score reads no system data at all. It works only from a leader's own description, which is why it can surface an assumption that no dashboard is instrumented to measure.",
        ],
      },
      {
        q: "Do we have to stop using our EHR, CRM, or BI platform?",
        a: [
          "No. Keep what works. An EHR holds clinical and administrative information, a CRM supports account and referral activity, a workflow system moves tasks, and a BI platform reports results. The score replaces none of them.",
          "The Healthcare Operations Belief Score examines a different layer: the assumption operating underneath those systems when the same situation recurs.",
        ],
      },
    ],
  },
  {
    heading: "The method",
    intro:
      "The mechanism behind the score, and the work it is built on.",
    faqs: [
      {
        q: "What is the Business Belief Map?",
        a: [
          "The Business Belief Map is the public mechanism behind the Healthcare Operations Belief Score. It breaks one repeated business situation into five connected stages.",
          "The five stages are: the repeated business moment, the current operating response, the real friction, the possible operating belief, and the first evidence. Mapping a single moment across all five is what turns a vague sense that something recurs into an assumption specific enough to test.",
        ],
      },
      {
        q: "What is “first evidence” and why start there?",
        a: [
          "First evidence is the smallest observable result that would suggest another operating reality is possible. It is deliberately bounded, so it can be attempted without an integration project or an organization-wide program.",
          "Examples include one recurring question answered through an approved, reusable path; one document class split into routine and exception handling; one department using approved internal AI sources; or one provider workflow measured before and after a bounded improvement.",
          "Starting small produces something more useful than a transformation claim: evidence that the organization can make its own intelligence more available, governed, and reusable. That evidence then determines what deserves expansion.",
        ],
      },
      {
        q: "What is the AI Merge methodology based on?",
        a: [
          "The AI Merge methodology combines established concepts from learning, expectations, behavioral reinforcement, identity, human performance, decision-making, organizational systems, and AI-supported pattern analysis.",
          "It was created by Manuj Aggarwal and published in the Mensa Research Journal. It should be treated as a strategic reflection tool unless direct validation research establishes stronger claims.",
        ],
      },
      {
        q: "Who created the Healthcare Operations Belief Score?",
        a: [
          "The Healthcare Operations Belief Score was created by Manuj Aggarwal, founder and CIO of TetraNoodle Technologies and creator of AI Merge.",
          "He is an enterprise AI and technology leader who has shipped AI systems with teams at IBM, Microsoft, Pearson, T-Mobile, and the United Nations, holds four patents, and has been published in the Mensa Research Journal. Those organizations reflect prior professional experience and do not imply endorsement of AI Merge or this offer.",
        ],
      },
    ],
  },
  {
    heading: "Privacy, AI, and what happens next",
    intro:
      "How your information is handled, what the technology can reach, and what follows the free profile.",
    faqs: [
      {
        q: "Does the system connect to our EHR or internal files?",
        a: [
          "No. The system does not independently access electronic health records, financial or billing systems, CRM systems, email, employee systems, patient records, scheduling platforms, or internal company files.",
          "It works only from what a respondent types or says into the guided reflection. Governed access to specific sources could only exist through a later, separately approved implementation, and is never part of the free score.",
        ],
      },
      {
        q: "Is our information sold or shared?",
        a: [
          "No. Your information is not sold. Third-party AI and infrastructure providers process data on our behalf under contractual confidentiality obligations, and selected team members may review limited information for quality assurance, safety, or support.",
          "You can request a copy of your data, a correction, or deletion at any time, and we respond within 30 days.",
        ],
      },
      {
        q: "What is the Healthcare Operations Belief Action Blueprint?",
        a: [
          "The Healthcare Operations Belief Action Blueprint is an optional paid next step offered only after the free Belief Profile has been delivered.",
          "It is designed to help define the earliest intervention point, a bounded first-proof opportunity, the necessary stakeholders, governance requirements, and an initial evidence plan. It is optional, and declining it does not limit the free result you already received.",
        ],
      },
      {
        q: "Does completing the score commit us to anything?",
        a: [
          "No. A free score authorizes nothing on its own: not system access, AI deployment, workflow automation, data transfer, vendor selection, employee monitoring, clinical use, or financial action.",
          "Each of those requires your organization's own review, governance, and approval.",
        ],
      },
    ],
  },
];

/** Every question published on /faq, in render order, for that page's markup. */
export const ALL_FAQ_PAGE_FAQS: Faq[] = [
  ...FAQ_GROUPS.flatMap((g) => g.faqs),
  ...ESSENTIAL_FAQS,
];
