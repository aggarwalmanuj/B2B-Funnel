"use client";

// Zone C accordion row. Same markup and native exclusive-accordion behaviour as
// before (shared `name` attribute, closed by default), plus the faq_open event
// carrying the question, so opened questions can be read back as fears the body
// copy failed to settle.
//
// The question is now an <h3> inside <summary>. Two reasons:
//
// 1. Outline. Eight questions previously existed as unstructured <summary> text
//    with no heading level, so the document outline jumped from the section
//    <h2> straight to nothing. Heading structure is how both assistive
//    technology and passage-ranking extractors decide where one answer ends and
//    the next begins.
// 2. Validity. <summary>'s content model explicitly permits a single heading
//    element, so this is not a hack.
//
// It renders identically: Tailwind's preflight resets heading font-size and
// weight to `inherit`, so the h3 inherits the summary's own type styles.

import { trackEvent } from "@/lib/analytics";
import { slugify } from "@/lib/site";

export function FaqItem({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  return (
    <details
      className="faq-item"
      name="faq"
      onToggle={(e) => {
        if (e.currentTarget.open) trackEvent("faq_open", { question });
      }}
    >
      <summary>
        {/* The id makes each answer independently linkable, using the same slug
            scheme as the copy of this question on /faq. */}
        <h3 id={slugify(question)} className="scroll-mt-24">
          {question}
        </h3>
      </summary>
      <div className="faq-body">{children}</div>
    </details>
  );
}
