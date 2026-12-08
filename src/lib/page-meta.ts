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
  "/contact": {
    image: "/og/contact.png",
    imageAlt: "Contact NeXDev Solutions",
    title: "Contact Us | NeXDev Solutions",
    description:
      "Get in touch with NeXDev Solutions. Book a free 30-minute strategy call about your website. No pitch, just clarity.",
  },
  "/book-call": {
    image: "/og/book-call.png",
    imageAlt: "Book your free strategy call",
    title: "Book a Free Strategy Call | NeXDev Solutions",
    description: "Pick a time for your free 30-minute call. We'll show you what's costing you conversions. No pitch.",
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
