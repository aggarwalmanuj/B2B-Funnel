// Glossary source data, rendered on /glossary and emitted as DefinedTermSet
// JSON-LD from the same array.
//
// Why a glossary earns its place on a one-page funnel:
//
// This site runs on invented vocabulary — "business belief", "Business Belief
// Map", "Belief Profile", "first evidence". A reader picks those up from
// context. A language model cannot, and neither can a retrieval index: asked
// "what is a business belief map", it either paraphrases marketing copy or
// declines. Defining the terms explicitly, in DefinedTerm markup, is what lets
// an assistant answer with this site's own definition and attribute it here.
//
// The industry section exists for the same reason in reverse. Spelling out EHR,
// CRM, PHI, and HIPAA connects proprietary vocabulary to entities the search
// and answer graphs already recognise, which is what places this site inside
// the healthcare-operations topic rather than adjacent to it.
//
// Definition style: the FIRST sentence must be a complete, standalone
// definition — that sentence is what gets quoted. Elaboration follows it.

export type Term = {
  term: string;
  /** Complete standalone definition. First sentence must stand on its own. */
  definition: string;
  /** Other terms in this glossary that this one references. Rendered as links
   *  and used to build the semantic relationships between entries. */
  related?: string[];
};

export type TermGroup = {
  heading: string;
  intro: string;
  terms: Term[];
};

export const GLOSSARY: TermGroup[] = [
  {
    heading: "AI Merge vocabulary",
    intro:
      "Terms specific to the Healthcare Operations Belief Score and the AI Merge methodology.",
    terms: [
      {
        term: "Business belief",
        definition:
          "A business belief is a possible operating assumption an organization repeatedly acts as though true. It is not a private thought, a psychological trait, or a culture statement: it is inferred from behavior, and is visible through workflow design, ownership, escalation paths, incentives, system configuration, repeated decisions, approval patterns, and leadership behavior. A business belief is always treated as a hypothesis to examine, never as an established fact.",
        related: ["Business Belief Map", "Possible operating belief"],
      },
      {
        term: "Healthcare Operations Belief Score",
        definition:
          "The Healthcare Operations Belief Score is a free, personalized reflection that names the operating assumption a healthcare organization repeatedly acts as though true, built from one recurring business moment a leader describes in their own words. It is educational and strategic, and is not an operational, financial, clinical, privacy, security, compliance, or legal audit, nor an AI-readiness certification. It requires no patient-specific information and no credit card.",
        related: ["Healthcare Operations Belief Profile", "Business Belief Map"],
      },
      {
        term: "Healthcare Operations Belief Profile",
        definition:
          "A Healthcare Operations Belief Profile is the personalized result the score produces, containing seven fields: the repeated business moment, the current operating response, the real friction, a possible operating belief, the business cost or opportunity, the moment to watch, and the first evidence worth considering. The profile is a structured operating hypothesis intended to be reviewed, corrected, shared with stakeholders, and refined or rejected, not a diagnosis of the organization.",
        related: ["Healthcare Operations Belief Score", "First evidence"],
      },
      {
        term: "Business Belief Map",
        definition:
          "The Business Belief Map is the public mechanism behind the Healthcare Operations Belief Score, breaking one repeated business situation into five connected stages: the repeated business moment, the current operating response, the real friction, the possible operating belief, and the first evidence. Mapping a single moment across all five stages is what turns a vague sense that something recurs into an assumption specific enough to test.",
        related: ["Business belief", "Repeated business moment", "First evidence"],
      },
      {
        term: "AI Merge",
        definition:
          "AI Merge is a methodology created by Manuj Aggarwal and TetraNoodle Technologies for helping organizations use artificial intelligence while strengthening the human and collective intelligence that gives the technology meaning. It was published in the Mensa Research Journal and combines established concepts from learning, expectations, behavioral reinforcement, identity, human performance, decision-making, organizational systems, and AI-supported pattern analysis.",
        related: ["Healthcare Operations Belief Score"],
      },
      {
        term: "Healthcare Operations Belief Action Blueprint",
        definition:
          "The Healthcare Operations Belief Action Blueprint is an optional paid next step offered only after the free Belief Profile has been delivered. It is designed to help define the earliest intervention point, a bounded first-proof opportunity, the necessary stakeholders, governance requirements, and an initial evidence plan. It is optional, and declining it does not limit the free result already received.",
        related: ["Bounded first proof", "Healthcare Operations Belief Profile"],
      },
      {
        term: "Bounded first proof",
        definition:
          "A bounded first proof is a deliberately small, governed change attempted in one place — one approved question, one source set, one department, one workflow — in order to produce evidence rather than a transformation claim. Starting small produces something more useful than an organization-wide program: evidence that the organization can make its own intelligence more available, governed, and reusable, which then determines what deserves expansion.",
        related: ["First evidence", "Governed usefulness"],
      },
      {
        term: "Governed usefulness",
        definition:
          "Governed usefulness is the design goal of giving each department the sources it genuinely needs while withholding the ones it should not see. It reframes internal AI access as a scoping problem rather than a permissions problem: sales needs approved account intelligence, operations needs procedures, and finance needs restricted information, so broad access to everything is neither useful nor safe.",
        related: ["Bounded first proof"],
      },
      {
        term: "Reinforcing loop",
        definition:
          "A reinforcing loop is the repeating sequence that trains an organization into a business belief: a question appears, several people search, an expert fills the gaps, an answer is produced, the immediate need is resolved, manual reconstruction gets the credit, and the next question follows the same path. Because each cycle ends in an answer, the loop looks like the process working, which is what allows the underlying assumption to go unexamined.",
        related: ["Business belief", "Repeated business moment"],
      },
    ],
  },
  {
    heading: "The five stages of the Business Belief Map",
    intro:
      "The five connected stages a single operating moment is broken into.",
    terms: [
      {
        term: "Repeated business moment",
        definition:
          "The repeated business moment is the specific situation that keeps happening, described narrowly enough to examine. Examples include a familiar leadership question that requires several people to search different systems, a routine referral that follows the same full manual path as an exceptional case, or a department that wants AI access when the organization cannot clearly define what that role should see.",
        related: ["Business Belief Map"],
      },
      {
        term: "Current operating response",
        definition:
          "The current operating response is what the organization actually does next when the repeated business moment appears: search, escalate, reconcile, re-enter, ask the expert, delay, create a workaround, add another approval, then return to the same manual path. It describes observed behavior rather than documented process.",
        related: ["Repeated business moment"],
      },
      {
        term: "Real friction",
        definition:
          "Real friction is the set of legitimate constraints that must stay visible in any honest account of the moment: data quality, staffing, changing requirements, professional judgment, system limits, privacy, security, regulation, unclear ownership, and incomplete information. The score does not erase these or explain them away, and it does not replace a technical or operational explanation with a psychological one.",
        related: ["Current operating response"],
      },
      {
        term: "Possible operating belief",
        definition:
          "A possible operating belief is the assumption the organization might repeatedly act as though true, stated in plain language and offered as an interpretation rather than a fact. Examples include “quality requires every case to follow the expert path,” “the accounting report should contain the full business explanation,” and “AI access must be broad to become useful.”",
        related: ["Business belief", "Real friction"],
      },
      {
        term: "First evidence",
        definition:
          "First evidence is the smallest observable result that would suggest another operating reality is possible. Examples include one recurring question answered through an approved, reusable path; one document class split into routine and exception handling; one department using approved internal AI sources; or one provider workflow measured before and after a bounded improvement.",
        related: ["Bounded first proof", "Moment to watch"],
      },
      {
        term: "Moment to watch",
        definition:
          "The moment to watch is the earliest observable point at which the operating pattern begins, making it the cheapest place to intervene. In the worked example on this site it is the moment the first response to a familiar question is “who knows where that information is?”",
        related: ["Repeated business moment", "First evidence"],
      },
    ],
  },
  {
    heading: "Healthcare operations terms",
    intro:
      "Standard industry terms and acronyms used across this site, spelled out.",
    terms: [
      {
        term: "EHR (electronic health record)",
        definition:
          "An electronic health record (EHR) is the system of record holding a patient's clinical and administrative information across encounters. In the context of this score, an EHR is one of several systems that hold part of an answer, which is why a cross-functional question often cannot be answered from any single system.",
      },
      {
        term: "CRM (customer relationship management)",
        definition:
          "A customer relationship management (CRM) system tracks account, contact, and activity history. In healthcare operations it commonly supports referral relationships and provider or payer account activity, holding commercial context that the clinical and financial systems do not.",
      },
      {
        term: "PHI (protected health information)",
        definition:
          "Protected health information (PHI) is individually identifiable health information governed by HIPAA, including names, dates of birth, medical-record numbers, and identifiable clinical details. No PHI is required or requested at any point in the Healthcare Operations Belief Score, and it should never be entered: an operating pattern can be described accurately without exposing any protected record.",
        related: ["HIPAA (Health Insurance Portability and Accountability Act)"],
      },
      {
        term: "HIPAA (Health Insurance Portability and Accountability Act)",
        definition:
          "The Health Insurance Portability and Accountability Act (HIPAA) is the United States law establishing privacy and security requirements for protected health information. The Healthcare Operations Belief Score does not determine, certify, or imply HIPAA compliance, and an organization's existing compliance and privacy review processes remain fully in force.",
        related: ["PHI (protected health information)"],
      },
      {
        term: "Referral intake",
        definition:
          "Referral intake is the process of receiving, interpreting, and acting on incoming patient referrals. Referrals commonly arrive as variable, multi-page, incomplete, or separately transmitted documents, so the operational challenge is not only extracting text but determining what belongs together, what is missing, what is routine, what needs judgment, and what should happen next.",
      },
      {
        term: "Patient access",
        definition:
          "Patient access covers the operational path a patient takes from first contact to a scheduled appointment, including intake, eligibility, authorization, and scheduling. An open appointment slot does not always mean a patient can be scheduled: the real decision may involve service requirements, provider fit, referral status, authorization, capacity, urgency, and missing information.",
      },
      {
        term: "Revenue cycle",
        definition:
          "The revenue cycle is the end-to-end financial process of a healthcare encounter, from registration and coding through claims, payment, and reconciliation. It generates operational and financial information that frequently has to be reconciled against clinical and administrative systems before a cross-functional question can be answered.",
      },
    ],
  },
];

/** Flat list, for the DefinedTermSet JSON-LD builder. */
export const ALL_TERMS = GLOSSARY.flatMap((g) => g.terms);
