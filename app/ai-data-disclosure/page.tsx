import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { pageMetadata, relatedLinks } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

// Rewritten from the ADHD consumer program's disclosure ("The ADHD Belief
// Score uses artificial intelligence…") to the actual B2B healthcare
// operations scope. See app/medical-disclaimer/page.tsx for why the leftover
// consumer copy was a topical-authority problem and not just a typo.

export const metadata: Metadata = pageMetadata({
  title: "AI and Data Disclosure",
  description:
    "How artificial intelligence is used in the Healthcare Operations Belief Score, what it never accesses, the limits of AI-generated output, and how human oversight works.",
  route: "aiDataDisclosure",
});

export default function AiDataDisclosurePage() {
  return (
    <ContentPage
      route="aiDataDisclosure"
      title="AI and Data Disclosure"
      description="Where AI is used in the Healthcare Operations Belief Score, what it never accesses, and the limits of what it can tell you."
      summary={
        <p>
          AI is used to{" "}
          <strong className="font-medium text-fg">
            organize the information you choose to describe
          </strong>{" "}
          into a structured Belief Profile. It does not connect to your EHR,
          finance system, CRM, email, or internal files, and it does not decide
          what is true about your organization. Every output is a hypothesis
          offered for human review.
        </p>
      }
      related={relatedLinks("privacy", "faq", "operationsDisclaimer", "glossary")}
    >
      <section>
        <h2 className="text-title">Where is AI used?</h2>
        <p className="mt-3">
          The Healthcare Operations Belief Score uses artificial intelligence to
          help organize the information you choose to provide during the guided
          reflection. The system connects what you describe: the recurring
          business moment, the current operating response, the friction that is
          genuinely present, the assumption the organization may repeatedly act
          as though true, the possible cost or unrealized opportunity, and the
          earliest moment worth watching. The Belief Profile you receive is
          generated with the assistance of AI, from your own words.
        </p>
      </section>

      <section>
        <h2 className="text-title">What does the AI never access?</h2>
        <p className="mt-3">
          The system does not independently access electronic health records,
          financial or billing systems, customer relationship management
          systems, email, employee systems, patient records, scheduling
          platforms, or internal company files. It works only from what a
          respondent types or says into the guided reflection. A later,
          separately approved implementation could provide governed access to
          specific sources, but that requires your organization&rsquo;s own
          review and written approval and is never part of the free score.
        </p>
      </section>

      <section>
        <h2 className="text-title">Does AI decide what is true about our organization?</h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> The system
          suggests a possible operating pattern and a possible belief for your
          review. It identifies relationships across the events, responses,
          decisions, friction, consequences, and repeated language you
          describe. It does not establish fact, assign blame to staff or
          leadership, or rank your organization. People remain responsible for
          determining what is accurate and what action is appropriate.
        </p>
      </section>

      <section>
        <h2 className="text-title">What are the limits of AI-generated output?</h2>
        <p className="mt-3">
          AI-generated reflections can be incomplete, imprecise, or simply
          wrong. Treat your Belief Profile as a hypothesis to examine, refine,
          accept, or reject, never as a factual statement about your
          organization. Do not make clinical, legal, financial, employment,
          vendor, or compliance decisions on the basis of it. See the{" "}
          <Link
            href="/medical-disclaimer"
            className="font-medium text-fg underline underline-offset-4"
          >
            Healthcare Operations Disclaimer
          </Link>{" "}
          for the full scope limits.
        </p>
      </section>

      <section>
        <h2 className="text-title">What information should never be submitted?</h2>
        <p className="mt-3">
          No patient-specific information is required. Do not enter protected
          health information (PHI), patient names, dates of birth,
          medical-record numbers, identifiable clinical details, account
          credentials, restricted financial records, or confidential employee
          information. The reflection asks about an operating pattern, which
          can be described accurately without exposing any protected record.
        </p>
      </section>

      <section>
        <h2 className="text-title">How is the information you provide handled?</h2>
        <p className="mt-3">
          The answers you provide are used to generate your personalized Belief
          Profile. Selected team members may review limited information for
          quality assurance, safety, or support. Your information is not sold.
          Third-party AI and infrastructure providers process data on our
          behalf under contractual confidentiality obligations. For collection,
          retention, and your rights, including access and deletion requests,
          see the{" "}
          <Link
            href="/privacy"
            className="font-medium text-fg underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-title">How does human oversight work?</h2>
        <p className="mt-3">
          AI output in this product is subject to human oversight processes,
          and the experience is designed so that you and your colleagues make
          the final judgment about what is true for your organization. A free
          score authorizes no system access, AI deployment, workflow
          automation, or data transfer on its own. If a result ever seems
          harmful or clearly wrong, contact us at{" "}
          <a
            className="font-medium text-fg underline underline-offset-4"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>{" "}
          so we can review it.
        </p>
      </section>

      <section>
        <h2 className="text-title">How are changes to this disclosure handled?</h2>
        <p className="mt-3">
          If how we use AI or handle data changes materially, we update this
          page and revise the date above.
        </p>
      </section>
    </ContentPage>
  );
}
