"use client";

// Sticky header that gains a border + blur once the page scrolls, signals
// position in the document without a hard layout jump.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ScorecardCta } from "@/components/scorecard-cta";

// Doorway page: no nav menu. The doc's hero spec forbids navigation that
// consumes meaningful height or leaks visitors away from the single CTA.
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-250 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
        scrolled
          ? "border-line bg-bg/75 backdrop-blur-lg"
          : "border-line"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/icon/logo.png"
            alt="AIMERGE"
            width={1274}
            height={179}
            priority
            // Without `sizes`, Next falls back to a 1x/2x srcset built from the
            // intrinsic 1274px width, so `priority` emitted a preload for the
            // 1920w AND 3840w variants of a logo that renders ~114px wide. That
            // preload competes for bandwidth with the real LCP element (the
            // hero) at the worst possible moment. The logo is h-4 (16px) tall,
            // h-5 (20px) from `sm`, at a 1274/179 ratio: ~114px and ~142px wide.
            sizes="(min-width: 640px) 142px, 114px"
            className="brand-logo h-4 w-auto sm:h-5"
          />
        </Link>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="cta-halo">
            <ScorecardCta variant="signal" location="header">
              {/* Long label overflows a 360px viewport next to the logo.
                  The trailing arrow is the ScorecardCta chevron, not literal text. */}
              <span className="hidden sm:inline">Free Healthcare Operations Score</span>
              <span className="sm:hidden">Free Score</span>
            </ScorecardCta>
          </span>
        </div>
      </div>
    </header>
  );
}
