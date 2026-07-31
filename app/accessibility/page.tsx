import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata, relatedLinks } from "@/lib/seo";
import { CONTACT_EMAIL, PUBLISHER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility",
  description:
    "Our commitment to an accessible experience: WCAG 2.2 Level AA target, the measures we take, known limitations, and how to report a barrier.",
  route: "accessibility",
});

export default function AccessibilityPage() {
  return (
    <ContentPage
      route="accessibility"
      title="Accessibility"
      description="Our WCAG 2.2 Level AA target, the measures we take, known limitations, and how to report an accessibility barrier."
      summary={
        <p>
          We aim to conform to{" "}
          <strong className="font-medium text-fg">
            WCAG 2.2, Level AA
          </strong>
          . This page lists the measures in place, the limitations we know
          about, and how to reach a person if you hit a barrier.
        </p>
      }
      related={relatedLinks("faq", "privacy", "terms", "glossary")}
    >
      <section>
        <h2 className="text-title">What is our commitment?</h2>
        <p className="mt-3">
          {PUBLISHER} wants everyone, including people with cognitive
          differences and visual, auditory, or motor disabilities, to be able
          to use this site. We aim to conform to the Web Content Accessibility
          Guidelines (WCAG) 2.2, Level AA, consistent with the Americans with
          Disabilities Act (ADA), the Accessible Canada Act, and comparable
          international standards.
        </p>
      </section>

      <section>
        <h2 className="text-title">What measures are in place?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Semantic HTML landmarks, a logical heading order, a visible
            breadcrumb trail on every sub-page, and a skip-to-content link.
          </li>
          <li>
            Full keyboard operability, with a visible high-contrast focus
            indicator.
          </li>
          <li>Color contrast checked against the WCAG AA thresholds.</li>
          <li>
            Text that scales with browser zoom, with pinch-zoom left enabled on
            mobile.
          </li>
          <li>
            Captions displayed on the video, which never autoplays with sound.
          </li>
          <li>
            Reduced-motion support: animations and video autoplay are disabled
            when your device requests reduced motion.
          </li>
          <li>Touch targets of at least 44 pixels on interactive controls.</li>
          <li>Alternative text on informative images.</li>
          <li>
            Data presented in tables uses real table semantics with row and
            column headers, so screen readers announce each cell in context.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-title">What limitations do we know about?</h2>
        <p className="mt-3">
          The video&rsquo;s captions are currently embedded in the picture
          rather than provided as a separate, screen-reader-adjustable caption
          track, and no audio-description track is available yet. Participant
          testimonial clips do not yet have transcripts. We are working to
          improve all three. Third-party services linked from this site,
          including the Belief Score itself, are covered by their own
          accessibility practices.
        </p>
      </section>

      <section>
        <h2 className="text-title">How do you report a barrier?</h2>
        <p className="mt-3">
          If you encounter an accessibility barrier on this site, or need any
          part of it in an alternative format, contact us at{" "}
          <a
            className="font-medium text-fg underline underline-offset-4"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          . Please describe the problem and the page it occurred on. We aim to
          respond within five business days.
        </p>
      </section>
    </ContentPage>
  );
}
