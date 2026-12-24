import type { Metadata } from "next";

// Title, description and social tags for the main pages. Case studies and the
// legal pages set their own. Canonical and share URLs are made absolute on the
// www domain by metadataBase in layout.js.
export const PAGE_META = {
  "/": {
    image: "/og/home.png",
    imageAlt: "Most websites just sit there. Yours will sell.",
    title: "Conversion-Focused Web Design | NeXDev Solutions",
    description:
      "We build conversion-focused websites in WordPress, Shopify, and custom code. Our SYNC Method turns traffic into leads and sales. Book a free strategy call.",
  },
  "/case-studies": {
    image: "/og/case-studies.png",
    imageAlt: "Real results, real clients.",
    title: "Case Studies and Client Results | NeXDev Solutions",
    description:
      "Real client results: 407 paid signups in 24 hours, 26X ROAS, a store sold out in 60 days. See how we built each website and funnel.",
  },
  "/book-call": {
    image: "/og/book-call.png",
    imageAlt: "Book your free strategy call",
    title: "Book a Free Strategy Call | NeXDev Solutions",
    description: "Pick a time for your free 30-minute call. We'll show you what's costing you conversions. No pitch.",
  },
  "/white-label": {
    // [[FILL: social share image]] The current one is drawn by
    // scripts/og-images.mjs. Put a new 1200x630 image in public/og to replace it.
    image: "/og/white-label.png",
    imageAlt: "Your agency's name on it. Our team behind it.",
    title: "White-Label Web Design, Development and AI for Agencies | NeXDev",
    description:
      "Websites, funnels and AI automations built under your agency's name. Paid pilot first, fixed written quotes, NDA before every brief.",
  },
  "/white-label/book-call": {
    image: "/og/partner-call.png",
    imageAlt: "Book your partner call",
    title: "Book a Partner Call | NeXDev Solutions",
    description:
      "30 minutes for agency owners. Bring one real project, and leave knowing which parts we'd take on and how it runs under your agency's name.",
  },
  "/white-label/brief": {
    image: "/og/white-label.png",
    imageAlt: "Your agency's name on it. Our team behind it.",
    title: "Send a Project Brief | NeXDev Solutions",
    description:
      "For agencies: tell us what your client needs and get a fixed written quote. No call needed. Delivered under your agency's name.",
  },
} as const;

export function pageMetadata(path: keyof typeof PAGE_META): Metadata {
  const { title, description, image, imageAlt } = PAGE_META[path];
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "NeXDev Solutions", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
