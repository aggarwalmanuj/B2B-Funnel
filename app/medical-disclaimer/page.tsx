import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata, relatedLinks } from "@/lib/seo";

// This page previously shipped the ADHD consumer program's medical disclaimer
// (crisis hotlines, FDA wording, "the ADHD Belief Score") on a B2B healthcare
// OPERATIONS site. Search engines and answer engines read a whole domain as one
// entity, so a page describing a mental-health self-assessment actively
// contradicted the homepage's subject and undermined the site's topical
// authority. Rewritten to the actual scope: an educational operations tool.
// The route is unchanged because it is already published in sitemap.xml,
// llms.txt, and the footer; only the title, H1, and body change.

export const metadata: Metadata = pageMetadata({
  title: "Healthcare Operations Disclaimer",
  description:
    "The Healthcare Operations Belief Score is an educational, strategic reflection tool, not an operational, financial, clinical, compliance, or legal audit.",
  route: "operationsDisclaimer",
});

export default function OperationsDisclaimerPage() {
  return (
    <ContentPage
      route="operationsDisclaimer"
      title="Healthcare Operations Disclaimer"
      description="The scope and limits of the Healthcare Operations Belief Score: what it is, what it is not, and who remains accountable for decisions."
      summary={
        <p>
          The Healthcare Operations Belief Score is an{" "}
          <strong className="font-medium text-fg">
            educational and strategic reflection tool
          </strong>
          . It produces a hypothesis about one operating assumption, based on
          one person&rsquo;s description of one business moment. It is not an
          audit, a certification, a clinical judgment, or a compliance
          determination, and it does not replace accountable professional
          review.
        </p>
      }
      related={relatedLinks("faq", "glossary", "aiDataDisclosure", "terms")}
    >
      <section>
        <h2 className="text-title">
          Is the Healthcare Operations Belief Score an audit?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> The score is not
          an operational, financial, clinical, privacy, security, compliance,
          or legal audit. It does not certify operational performance,
          financial accuracy, cybersecurity posture, privacy practice, HIPAA
          compliance, legal compliance, clinical safety, or AI readiness. It
          examines one possible operating assumption and suggests where first
          evidence might be found. Where a formal judgment is required, engage
          qualified specialists.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          Is this clinical advice or a medical device?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> The score is not
          a medical device, clinical decision support, diagnostic software, or
          medical advice, and it has not been evaluated by the U.S. Food and
          Drug Administration, Health Canada, or any other regulatory body. It
          examines how an organization coordinates work and information. It
          makes no statement about any patient, diagnosis, treatment, or
          individual&rsquo;s health, and it must never be used to inform a
          decision about a person&rsquo;s care.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          Does the score determine regulatory compliance?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> Nothing in the
          score or the resulting Belief Profile determines, certifies, or
          implies compliance with HIPAA, the HITECH Act, state privacy law,
          PIPEDA, GDPR, information-security frameworks, payer requirements,
          accreditation standards, or any other legal or regulatory obligation.
          Your organization&rsquo;s existing compliance, privacy, security, and
          legal review processes remain fully in force.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          Can one person&rsquo;s answers describe the whole organization?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> No single
          respondent represents a complete organization. The result reflects
          the perspective, role, visibility, and operating moment of the person
          who completed it. Treat it as an executive hypothesis, a conversation
          starter, or a discovery input, not an organizational diagnosis. Where
          the question matters, compare the result with another stakeholder,
          actual workflow evidence, system data, or source documents.
        </p>
      </section>

      <section>
        <h2 className="text-title">What information should never be entered?</h2>
        <p className="mt-3">
          No patient-specific information is required at any point. Do not
          enter protected health information (PHI), patient names, dates of
          birth, medical-record numbers, identifiable clinical details, account
          credentials, restricted financial records, or confidential employee
          information. Describe the operating pattern, not the people or
          records inside it. If a description cannot be given without exposing
          protected information, do not submit it.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          Does a Belief Profile guarantee an operational outcome?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> The profile
          offers a possible interpretation, not a prediction. Operating
          conditions in healthcare organizations arise from staffing, software,
          data quality, regulation, privacy and security requirements,
          financing, vendors, changing demand, professional judgment, unclear
          ownership, and genuine capacity limits. The score examines one
          assumption operating inside those realities; it does not replace a
          technical or operational explanation, and it makes no promise about
          cost, revenue, capacity, quality, or timeline.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          Do participant accounts predict what our organization will experience?
        </h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> Experiences
          shared on this site are individual accounts of the broader AI Merge
          engagement, not of the free score, and they are not guarantees.
          Individual and organizational results vary.
        </p>
      </section>

      <section>
        <h2 className="text-title">Who remains accountable for decisions?</h2>
        <p className="mt-3">
          Your organization does. A free score authorizes nothing on its own:
          not system access, AI deployment, workflow automation, data transfer,
          vendor selection, employee monitoring, clinical use, or financial
          action. Each of those requires your own review, governance, and
          approval. The score supports thinking; people remain responsible for
          judgment and action.
        </p>
      </section>
    </ContentPage>
  );
}
