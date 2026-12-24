import { pageMetadata } from "@/lib/page-meta";
import Navbar from "../_components/Navbar";
import FinalCTA from "../_components/FinalCTA";
import Hero from "./_components/Hero";
import AgencyProof from "./_components/AgencyProof";
import Rules from "./_components/Rules";
import Audience from "./_components/Audience";
import Services from "./_components/Services";
import ProofCards from "./_components/ProofCards";
import Founder from "./_components/Founder";
import Steps from "./_components/Steps";
import Compare from "./_components/Compare";
import PartnerReviews from "./_components/PartnerReviews";
import PartnerFAQ from "./_components/PartnerFAQ";
import StickyBar from "./_components/StickyBar";
import BriefModal from "./_components/BriefModal";
import { PARTNER_FAQS } from "./_components/faq-data";
import { FACTS } from "./_components/facts";
import { WithFills } from "./_components/Fill";
import { BOOKING_HREF, BRIEF_HREF, BRIEF_LABEL, CTA_LABEL, FOOTER_LINKS, NAV_LINKS } from "./_components/constants";
import { ReduceMotionConfig } from "./_components/reduce-motion";
import "./_components/white-label.css";

export const metadata = pageMetadata("/white-label");

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PARTNER_FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function WhiteLabelPage() {
  return (
    <main className="wl-page relative min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <ReduceMotionConfig>
        <Navbar links={NAV_LINKS} ctaLabel={CTA_LABEL} ctaHref={BOOKING_HREF} tone="dark" />
        <Hero />
        {/* The company logos (LogoRow.tsx) are hidden for now. They went here. */}
        <AgencyProof />
        <Rules />
        <Audience />
        <Services />
        <ProofCards />
        <PartnerReviews />
        <Founder />
        <Steps />
        <Compare />
        <PartnerFAQ />
        <FinalCTA
          headline="Bring us the project your team has no time for."
          subline="30 minutes. We'll tell you if we can take it on, and how fast. If we're not the right fit, we'll tell you that too."
          ctaLabel={CTA_LABEL}
          ctaHref={BOOKING_HREF}
          ctaLocation="partner_final"
          secondaryLink={{ label: `Not ready for a call? ${BRIEF_LABEL}`, href: BRIEF_HREF, location: "partner_final_brief" }}
          quickLinks={FOOTER_LINKS}
          clientCount={FACTS.clientCount ? <WithFills text={FACTS.clientCount} /> : null}
          note="Paid pilot first. Fixed written quote. Your brand on everything."
          tagline="The build team behind growing agencies."
        />
        <StickyBar />
        <BriefModal />
      </ReduceMotionConfig>
    </main>
  );
}
