import type { Metadata } from "next";
import { CASE_STUDY } from "./data";
import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import { caseStudyDescription } from "../_components/description";
import { ORGANIZATION_ID } from "@/lib/organization";

const title = `${CASE_STUDY.seoTitle} | NeXDev`;
const description = caseStudyDescription(CASE_STUDY);
const path = "/case-studies/case-study-reality-cheque-funnel";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, type: "article", url: path },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: CASE_STUDY.headline,
    headline: title,
    about: CASE_STUDY.client,
    description,
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: CASE_STUDY.agencyName },
    keywords: CASE_STUDY.meta.services.join(", "),
  };

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyTemplate data={CASE_STUDY} />
    </>
  );
}
