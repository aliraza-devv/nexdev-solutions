import type { Metadata } from "next";

// Title, description and social tags for the main pages. Case studies and the
// legal pages set their own. Canonical and share URLs are made absolute on the
// www domain by metadataBase in layout.js.
export const PAGE_META = {
  "/": {
    title: "Conversion-Focused Web Design | NeXDev Solutions",
    description:
      "We build conversion-focused websites in WordPress, Shopify, and custom code. Our SYNC Method turns traffic into leads and sales. Book a free strategy call.",
  },
  "/case-studies": {
    title: "Case Studies and Client Results | NeXDev Solutions",
    description:
      "Real client results: 407 paid signups in 24 hours, 26X ROAS, a store sold out in 60 days. See how we built each website and funnel.",
  },
  "/contact": {
    title: "Contact Us | NeXDev Solutions",
    description:
      "Get in touch with NeXDev Solutions. Book a free 30-minute strategy call about your website. No pitch, just clarity.",
  },
  "/book-call": {
    title: "Book a Free Strategy Call | NeXDev Solutions",
    description: "Pick a time for your free 30-minute call. We'll show you what's costing you conversions. No pitch.",
  },
  "/sync-method": {
    title: "The SYNC Method | NeXDev Solutions",
    description:
      "Sales architecture, narrative design, neuro persuasion and conversion engineering: the four layers behind the websites we build.",
  },
} as const;

export function pageMetadata(path: keyof typeof PAGE_META): Metadata {
  const { title, description } = PAGE_META[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "NeXDev Solutions", url: path, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}
