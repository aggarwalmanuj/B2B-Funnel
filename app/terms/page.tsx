import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { pageMetadata, relatedLinks } from "@/lib/seo";
import { CONTACT_EMAIL, PUBLISHER } from "@/lib/site";

// The previous version governed a waitlist, curated cohorts, and paid Calendly
// "clarity calls" — none of which exist on this site — and disclaimed ADHD
// diagnosis on a B2B operations property. Rewritten to govern what this funnel
// actually offers: a free score and an optional paid Blueprint afterwards.

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "The terms governing use of this site and the free Healthcare Operations Belief Score, including scope, acceptable use, intellectual property, and liability.",
  route: "terms",
});

export default function TermsPage() {
  return (
    <ContentPage
      route="terms"
      title="Terms of Use"
      description="The terms governing your use of this site and the free Healthcare Operations Belief Score."
      summary={
        <p>
          Using this site means you accept these terms. The Healthcare
          Operations Belief Score is{" "}
          <strong className="font-medium text-fg">
            free and creates no obligation
          </strong>{" "}
          on either side. It is an educational tool, not professional advice,
          and your organization remains responsible for its own decisions.
        </p>
      }
      related={relatedLinks("privacy", "operationsDisclaimer", "aiDataDisclosure", "faq")}
    >
      <section>
        <h2 className="text-title">What does the free score include?</h2>
        <p className="mt-3">
          The Healthcare Operations Belief Score is free and requires no credit
          card. You receive the complete Belief Profile before any paid offer
          is presented. Afterwards you may be offered an optional paid
          Healthcare Operations Belief Action Blueprint. That next step is
          entirely optional, and declining it does not limit the free result
          you already received.
        </p>
      </section>

      <section>
        <h2 className="text-title">Is anything here professional advice?</h2>
        <p className="mt-3">
          <strong className="font-medium text-fg">No.</strong> {PUBLISHER} and
          AI Merge provide educational and reflective tools. Nothing on this
          site or in a Belief Profile is medical, clinical, legal, financial,
          accounting, security, or compliance advice, and nothing here
          certifies compliance with any regulation. See the{" "}
          <Link
            href="/medical-disclaimer"
            className="font-medium text-fg underline underline-offset-4"
          >
            Healthcare Operations Disclaimer
          </Link>{" "}
          for the full scope limits. Engage qualified professionals for those
          judgments.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          What are you responsible for when using the score?
        </h2>
        <p className="mt-3">
          You are responsible for the information you submit and for having the
          authority to describe the operating situation you describe. Do not
          submit protected health information, patient records, credentials,
          restricted financial records, or confidential employee information. A
          Belief Profile is a hypothesis; deciding what to do about it, and
          obtaining the internal approvals to do it, remains your
          organization&rsquo;s responsibility.
        </p>
      </section>

      <section>
        <h2 className="text-title">What counts as acceptable use?</h2>
        <p className="mt-3">
          Use the site for its intended purpose. Do not scrape it, submit
          automated or fraudulent entries, attempt to access other
          people&rsquo;s data, interfere with its operation, or resell or
          republish the score or its output as your own product. We may remove
          entries that appear fraudulent and may withdraw access for misuse.
        </p>
      </section>

      <section>
        <h2 className="text-title">Who owns the methodology and the content?</h2>
        <p className="mt-3">
          AI Merge, the Business Belief Map, the Healthcare Operations Belief
          Score, and the content of this site are proprietary intellectual
          property created by Manuj Aggarwal and {PUBLISHER}, and are protected
          by copyright and other applicable rights. The Belief Profile you
          receive is yours to use inside your organization. The underlying
          methodology, wording, and structure are not licensed for
          redistribution or commercial reuse.
        </p>
      </section>

      <section>
        <h2 className="text-title">
          What are the limits of liability and availability?
        </h2>
        <p className="mt-3">
          The site and the free score are provided as-is and as-available,
          without warranties of any kind, and may change or be withdrawn at any
          time. To the maximum extent permitted by law, our total liability for
          any claim related to the site or the free score is limited to the
          amount you paid us in the preceding twelve months. Nothing in these
          terms excludes liability that cannot lawfully be excluded.
        </p>
      </section>

      <section>
        <h2 className="text-title">Which law applies?</h2>
        <p className="mt-3">
          These terms are governed by the laws of British Columbia, Canada,
          where {PUBLISHER} operates, without regard to conflict-of-law rules.
        </p>
      </section>

      <section>
        <h2 className="text-title">How do you contact us?</h2>
        <p className="mt-3">
          Questions about these terms? Email{" "}
          <a
            className="font-medium text-fg underline underline-offset-4"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </ContentPage>
  );
}
