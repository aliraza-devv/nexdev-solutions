// Company details for search engines and AI assistants (schema.org), shown on
// the home page. Case studies point at the same @id, so both are read as one
// company.
//
// Left out on purpose until the owner confirms them: the founding year (the site
// says 2016, the Clutch profile says 2024) and the location.
const SITE = "https://www.nexdevsolutions.net";

export const ORGANIZATION_ID = `${SITE}/#organization`;

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "NeXDev Solutions",
      alternateName: "NeXDev",
      url: `${SITE}/`,
      logo: `${SITE}/assets/nexdev-full-logo-black.png`,
      email: "info@nexdevsolutions.net",
      description:
        "NeXDev Solutions builds conversion-focused websites, stores and sales funnels in WordPress, Shopify and custom code. It also does white-label web design and development for agencies.",
      founder: {
        "@type": "Person",
        name: "Ali Raza",
        jobTitle: "Founder",
        image: `${SITE}/assets/founder.webp`,
        sameAs: [
          "https://www.linkedin.com/in/aliraza-developer/",
          "https://www.instagram.com/websitewithaliraza/",
        ],
      },
      sameAs: [
        "https://www.linkedin.com/company/nexdev-solutions",
        "https://www.instagram.com/nexdevsolutions/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "NeXDev Solutions",
      url: `${SITE}/`,
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};
