import { pageMetadata } from "@/lib/page-meta";
import { ORGANIZATION_SCHEMA } from "@/lib/organization";
import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import LogosStrip from "./_components/Logos";
import Problem from "./_components/Problem";
import ConversionCalculator from "./_components/ConversionCalculator";
import Solution from "./_components/Solution";
import SolutionFlowMap from "./_components/SolutionFlowMap";
import OurProcess from "./_components/OurProcess";
import Results from "./_components/Results";
import Testimonials from "./_components/Testimonials";
import ReviewsMarquee from "./_components/ReviewsMarquee";
import Deliverables from "./_components/Deliverables";
import WhyUs from "./_components/WhyUs";
import Founder from "./_components/Founder";
import AgencyBand from "./_components/AgencyBand";
import FAQ from "./_components/FAQ";
import FinalCTA from "./_components/FinalCTA";

// Draw the top of the page first. Laying out the whole long page before showing
// anything left a slow phone blank for about 4 seconds. This holds back everything
// under the first screen for one frame, only on a full page load with no #section
// in the address, so menu links, scrolling and animations behave as before. It is
// a string inside a div so it runs while the page is read and never re-runs.
const DRAW_TOP_FIRST = `<script>(function(){if(location.hash)return;var s=document.createElement("style");s.textContent=".below-fold{content-visibility:hidden;contain-intrinsic-size:auto 12000px}";document.head.appendChild(s);function show(){s.remove()}requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(show,0)})});setTimeout(show,5000)})()</script>`;

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
      />
      <Navbar />
      <div className="min-1281:flex min-1281:h-[100dvh] min-1281:flex-col">
        <Hero />
        <LogosStrip />
      </div>
      <div hidden dangerouslySetInnerHTML={{ __html: DRAW_TOP_FIRST }} />
      <div className="below-fold">
      <Problem />
      {/* Solution temporarily hidden while SolutionFlowMap is reviewed
          in its place, per request. Swap back by uncommenting this and
          removing SolutionFlowMap below. */}
      {/* <Solution /> */}
      <SolutionFlowMap />
      <Results />
      <Testimonials />
      <ReviewsMarquee />
      {/* Calculator ("The Math") hidden on request. To bring it back,
          uncomment this and the "The Math" link in Navbar.tsx. */}
      {/* <ConversionCalculator /> */}
      <OurProcess
        chipText="HOW WE WORK"
        headingLines={[
          "From first call to a website",
          <span key="converts">
            that actually{" "}
            <span className="text-[#5C45FD] italic">converts.</span>
          </span>,
        ]}
        layers={[
          {
            letter: "1",
            title: "DISCOVERY & RESEARCH",
            desc: "We map your audience, your competitors, and every reason people leave. Most agencies skip this. That's why their sites don't sell.",
          },
          {
            letter: "2",
            title: "SYNC METHOD AUDIT",
            desc: "We figure out what your page needs to do before we decide how it looks. Design gets a job, not a guess.",
          },
          {
            letter: "3",
            title: "DESIGN & DEVELOPMENT",
            desc: "Psychology-informed layouts, high-conversion copy, lightning-fast development, and CTA engineering built together as a single unified system.",
          },
          {
            letter: "4",
            title: "LAUNCH & SUPPORT",
            desc: "Full SEO foundation, conversion tracking setup, and speed optimizations combined with 30 days monitoring to guarantee top performance.",
          },
        ]}
      />
      <Deliverables />
      <WhyUs />
      <Founder />
      <AgencyBand className="pb-20 lg:pb-32" />
      <FAQ />
      <FinalCTA />
      </div>
    </main>
  );
}
