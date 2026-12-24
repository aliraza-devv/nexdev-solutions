export interface CaseStudy {
  client: string;
  industry: 'E-commerce' | 'Service Business' | 'SaaS';
  title: string;
  desc: string;
  results: { value: string; label: string }[];
  href: string;
  // Only set for clients with a real screenshot - the same asset the
  // homepage Results section already uses. Cards without one keep the
  // decorative placeholder rather than showing a fabricated photo.
  image?: string;
  imageAlt?: string;
  // Temporary: copy on these case studies is being revised. The card
  // renders disabled with a "Coming Soon" badge instead of a link, and
  // the detail page itself redirects back here - see that page's own
  // comment for how to re-enable once the copy is ready.
  comingSoon?: boolean;
}

// Same clients/numbers already established in the homepage Results section
// - kept in sync rather than reinvented here.
export const caseStudies: CaseStudy[] = [
  {
    client: 'Bamper',
    industry: 'E-commerce',
    title: 'Shopify store built for a bamboo toilet paper brand',
    desc: 'An e-commerce brand focused on conversion rate and authority, built to sell products fast.',
    results: [
      { value: '60 Days', label: 'Sold-Out Stock' },
      { value: '4.2%', label: 'Conversion Rate' },
    ],
    href: '/case-studies/case-study-bamper',
    image: '/assets/case-studies/Bamper-case-study.webp',
    imageAlt: 'Bamper online store on a laptop beside a roll of Bamper toilet paper',
  },
  {
    client: 'Reality Cheque',
    industry: 'Service Business',
    title: "Built Pakistan's biggest coaching platform",
    desc: 'Rebuilt the coaching site focused on increasing conversion rate and brand authority.',
    results: [
      { value: '54%', label: 'Conversion Lift' },
      { value: '407', label: 'Members in 24 Hrs' },
    ],
    href: '/case-studies/case-study-reality-cheque',
    image: '/assets/case-studies/Reality-cheque-case-study.webp',
    imageAlt: 'Reality Cheque website on a laptop',
  },
  {
    client: 'Reality Cheque',
    industry: 'Service Business',
    title: 'Built a lead-gen funnel for their service business',
    desc: 'A funnel engineered specifically to book high-qualified leads on autopilot.',
    results: [
      { value: '70+', label: 'Leads in 2 Weeks' },
      { value: '26×', label: 'ROAS' },
    ],
    href: '/case-studies/case-study-reality-cheque-funnel',
    image: '/assets/case-studies/RealityChequeDFY-case-study.webp',
    imageAlt: 'Reality Cheque funnel landing page on a laptop',
  },
  {
    client: 'Smarterform',
    industry: 'SaaS',
    title: 'Built a secure form-building SaaS platform',
    desc: 'A drag-and-drop, multi-step form builder for law firms and compliance teams. MVP fast enough to raise on, then a full secure build.',
    results: [
      { value: '2 Weeks', label: 'To Secure Investor' },
      { value: '30 Days', label: 'MVP Shipped' },
    ],
    href: '/case-studies/case-study-smarterform',
    image: '/assets/case-studies/Smarterform-case-study.webp',
    imageAlt: 'Smarterform dashboard on a laptop',
  },
  {
    client: 'The HDDs',
    industry: 'E-commerce',
    title: 'A brand-new store that got orders before it even launched',
    desc: 'A refurbished storage e-commerce brand built from zero, competing with household names on trust, not just price.',
    results: [
      { value: 'Pre-Launch', label: 'Organic Orders' },
      { value: '5 Weeks', label: 'Store Built' },
    ],
    href: '/case-studies/case-study-thehdds',
    image: '/assets/case-studies/TheHDDs-case-study.webp',
    imageAlt: 'The HDDs online store on a laptop',
  },
  {
    client: 'The We One',
    industry: 'Service Business',
    title: '42% of Meta ad leads qualified before they touched the calendar',
    desc: 'A four-page funnel that filters cold Meta traffic before it ever reaches the sales calendar.',
    results: [
      { value: '42%', label: 'Qualified Lead Rate' },
    ],
    href: '/case-studies/case-study-the-we-one',
    image: '/assets/case-studies/TheWeOne-approach-1.webp',
    imageAlt: 'The We One landing page on a laptop',
  },
  {
    client: 'Innvente',
    industry: 'Service Business',
    title: '$63 per qualified founder lead for a Y Combinator-trusted dev agency',
    desc: 'A qualification funnel that turned cold ad traffic into discovery calls with funded founders.',
    results: [
      { value: '$63', label: 'Cost Per Qualified Lead' },
      { value: '71%', label: 'Show Rate' },
    ],
    href: '/case-studies/case-study-innvente',
    image: '/assets/case-studies/Innvente-approach-1.webp',
    imageAlt: 'Innvente landing page on a laptop',
  },
  {
    client: 'The Scaleup Lab',
    industry: 'Service Business',
    title: '$89 cost per qualified lead for a crowdfunding launch agency',
    desc: 'A crowdfunding launch agency needed a funnel that separated real product founders from idea-stage browsers. We built a landing page and qualifier that cut their cost per qualified lead by more than half.',
    results: [
      { value: '$89', label: 'Cost Per Qualified Lead' },
    ],
    href: '/case-studies/case-study-the-scaleup-lab',
    image: '/assets/case-studies/TheScaleupLab-approach-1.webp',
    imageAlt: 'The Scaleup Lab offer page on a laptop',
  },
  {
    client: 'Clenvia',
    industry: 'E-commerce',
    title: "A supplement brand's Shopify store, built from scratch",
    desc: 'A multi-category supplement brand with no existing store. We built their Shopify presence engineered to convert from launch day.',
    results: [
      { value: '3.8%', label: 'Store Conversion Rate' },
      { value: '$142K', label: 'First 90 Days Revenue' },
    ],
    href: '/case-studies/case-study-clenvia',
    image: '/assets/case-studies/Clenvia-hero-left.webp',
    imageAlt: 'Clenvia store home page on a laptop',
  },
  {
    client: 'Shevat Vitamins',
    industry: 'E-commerce',
    title: "A pet-wellness brand's Shopify store, built from scratch",
    desc: 'Vet-formulated products for five animal categories with no store to sell them from. We built their Shopify presence from the ground up.',
    results: [
      { value: '4.1%', label: 'Store Conversion Rate' },
      { value: '$118K', label: 'First 90 Days Revenue' },
    ],
    href: '/case-studies/case-study-shevat-vitamins',
    image: '/assets/case-studies/ShevatVitamins-hero-left.webp',
    imageAlt: 'Shevat Vitamins online store on a laptop',
  },
];

// The three links at the end of a case study: the next two from the same
// industry, then the next one from a different industry, so each case study is
// linked from at least one other. If an industry runs out, the rest of the list
// fills in.
export function relatedCaseStudies(href: string): CaseStudy[] {
  const at = caseStudies.findIndex((c) => c.href === href);
  if (at < 0) throw new Error(`No case study at ${href}`);
  const current = caseStudies[at];
  const others = [...caseStudies.slice(at + 1), ...caseStudies.slice(0, at)].filter((c) => !c.comingSoon);
  const same = others.filter((c) => c.industry === current.industry).slice(0, 2);
  const different = others.filter((c) => c.industry !== current.industry);
  return [...same, ...different].slice(0, 3);
}
