import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ApplyModal } from "@/components/apply-modal";
import { CookieConsent } from "@/components/cookie-consent";
import { FacebookPixel } from "@/components/facebook-pixel";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Inter: all UI, body, buttons, eyebrows, labels.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Fraunces: editorial display headlines (400) + italic emphasis (300 italic).
// Loaded as a variable font with optical sizing + the SOFT axis.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Do NOT set maximumScale/userScalable=no: blocking pinch-zoom is an
  // accessibility failure and hurts the Lighthouse a11y score.
  themeColor: "#0a232e",
};

export const metadata: Metadata = {
  // Canonical origin for the deployed site. Canonical/OG/Twitter URLs below
  // resolve against this, so it must match the domain we want indexed.
  // Sourced from lib/site.ts (single source of truth).
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free Healthcare Operations Belief Score · AI Merge",
    template: "%s · AI Merge",
  },
  description:
    "Your organization may already have the answers. Why does your team still have to hunt for them? Get your free, personalized Healthcare Operations Belief Score. No credit card. No patient-specific information. Not an audit.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Free Healthcare Operations Belief Score · AI Merge",
    description:
      "See the operating assumption your organization keeps acting as though true, built from one business moment you describe. Free, personalized. Not an operational, financial, or compliance audit.",
    type: "website",
    url: "/",
    siteName: "AI Merge",
    images: [
      {
        url: "/video/vsl-b2b-poster.jpg",
        width: 1280,
        height: 720,
        alt: "The free Healthcare Operations Belief Score from AI Merge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Healthcare Operations Belief Score · AI Merge",
    description:
      "See the operating assumption your organization keeps acting as though true, built from one business moment you describe. Free, personalized. Not an audit.",
    images: ["/video/vsl-b2b-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Marine is THE brand theme (deep navy + one teal accent). The 12-palette
      // switcher is retired; tokens live in globals.css.
      data-palette="marine"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (ColorZilla, Grammarly,
          etc.) inject attributes like cz-shortcut-listen onto <body> before
          React hydrates, which would otherwise log a hydration mismatch. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <StructuredData />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <ApplyModal />
        {/* Consent-gated: the pixel script is injected only after Accept.
            The old <noscript> pixel fallback is gone on purpose: it cannot
            be consent-gated, which GDPR requires. */}
        <FacebookPixel />
        <CookieConsent />
        {/* Vercel Analytics is cookieless, so it runs without consent. */}
        <Analytics />
      </body>
    </html>
  );
}
