import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { pageMetadata, relatedLinks } from "@/lib/seo";
import { CONTACT_EMAIL, PUBLISHER } from "@/lib/site";

// Rewritten for accuracy as much as for SEO. The previous version described a
// waitlist form, Calendly bookings, and an Azure Cosmos DB that this site no
// longer has (see the "remove unused built-in lead backend" commit and
// lib/scorecard.ts, which hands off to aimerge.live instead of storing a lead).
// It also published hello@aimerge.ai while the footer and Organization schema
// published feedback@tetranoodle.com. A privacy policy that misdescribes its
// own site is an E-E-A-T liability, and two contact addresses are two competing
// entity signals. Every claim below is verifiable in this repository.

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What this site collects, the analytics and advertising tools it uses, how consent works, where information is processed, and how to request access or deletion.",
  route: "privacy",
});

export default function PrivacyPage() {
  return (
    <ContentPage
      route="privacy"
      title="Privacy Policy"
      description="What this site collects, how consent works, where your information is processed, and how to request access or deletion."
      summary={
        <p>
          This page collects{" "}
          <strong className="font-medium text-fg">no form submissions</strong>.
          It records anonymous usage analytics, and, only after you accept
          cookies, product analytics and advertising measurement. The Belief
          Score itself runs on the AI Merge platform, where the information you
          enter is handled under this policy.
        </p>
      }
      related={relatedLinks("aiDataDisclosure", "terms", "faq", "accessibility")}
    >
      <section>
        <h2 className="text-title">What does this site collect?</h2>
        <p className="mt-3">
          This doorway page has no sign-up form. It stores three things in your
          browser: your cookie choice, a first-touch record of how you arrived
          (landing page, referring site, UTM campaign parameters, and ad-click
          identifiers such as <code>fbclid</code> or <code>gclid</code>), and a
          randomly generated visitor reference. The visitor reference is a
          random identifier; it contains no name, email, or other personal
          detail. These values travel with you to the Belief Score so we can
          tell which channels work.
        </p>
      </section>

      <section>
        <h2 className="text-title">What does the Belief Score collect?</h2>
        <p className="mt-3">
          When you begin the score you are handed off to the AI Merge platform.
          There you provide your contact details and your written answers about
          one operating moment. No patient-specific information is requested or
          required at any point; see the{" "}
          <Link
            href="/ai-data-disclosure"
            className="font-medium text-fg underline underline-offset-4"
          >
            AI and Data Disclosure
          </Link>{" "}
          for how those answers are processed.
        </p>
      </section>

      <section>
        <h2 className="text-title">Which analytics and advertising tools are used?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="font-medium text-fg">Vercel Analytics</strong> —
            cookieless, collects no personal data, and runs without consent.
          </li>
          <li>
            <strong className="font-medium text-fg">PostHog</strong> — product
            analytics and session replay, with all keyboard input masked. Runs
            only after you accept cookies.
          </li>
          <li>
            <strong className="font-medium text-fg">Meta Pixel</strong> —
            advertising measurement. Runs only after you accept cookies.
          </li>
        </ul>
        <p className="mt-3">
          PostHog and the Meta Pixel use cookies and local storage to
          distinguish visitors. We use this data to improve the site and
          measure campaigns, never to sell your information.
        </p>
      </section>

      <section>
        <h2 className="text-title">How does cookie consent work?</h2>
        <p className="mt-3">
          Nothing that sets an analytics or advertising cookie loads until you
          press Accept in the cookie banner. Declining keeps PostHog and the
          Meta Pixel switched off entirely; only the cookieless measurement
          above continues. Your choice is stored in your browser, and clearing
          site data resets it so the banner appears again.
        </p>
      </section>

      <section>
        <h2 className="text-title">Where is your information processed?</h2>
        <p className="mt-3">
          This site is hosted on Vercel. Analytics data is processed by PostHog
          and Meta under their own terms. Information you provide inside the
          Belief Score is processed by AI Merge and its AI and infrastructure
          providers, who act on our behalf under contractual confidentiality
          obligations. {PUBLISHER} operates from Vancouver, Canada, and
          information may be processed in Canada and the United States.
        </p>
      </section>

      <section>
        <h2 className="text-title">How long is information kept?</h2>
        <p className="mt-3">
          Browser-stored values persist until you clear your site data.
          Analytics records follow each provider&rsquo;s standard retention
          period. Information submitted to the Belief Score is retained until
          you ask us to delete it.
        </p>
      </section>

      <section>
        <h2 className="text-title">How do you request access or deletion?</h2>
        <p className="mt-3">
          You can request a copy of your data, a correction, or deletion at any
          time by emailing{" "}
          <a
            className="font-medium text-fg underline underline-offset-4"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          . We respond within 30 days.
        </p>
      </section>

      <section>
        <h2 className="text-title">How are changes to this policy handled?</h2>
        <p className="mt-3">
          If this policy changes materially we note it here and revise the date
          above.
        </p>
      </section>
    </ContentPage>
  );
}
