import { ORGANIZATION_ID, ORGANIZATION_SCHEMA } from "@/lib/organization";
import { PAGE_META } from "@/lib/page-meta";

import { PARTNER_FAQS } from "./faq-data";
import { SERVICES } from "./services-data";

// The page's details for search engines and AI assistants (schema.org): what we
// offer, who it is for, and which company is behind it. It only repeats what the
// page says. No prices here, the same as on the page.
const SITE = "https://www.nexdevsolutions.net";
const PAGE = `${SITE}/white-label`;
const { title, description } = PAGE_META["/white-label"];

// The page uses a hyphen that never breaks (\u2011). Here a normal one is better.
const plain = (text: string) => text.replace(/\u2011/g, "-");

export const PARTNER_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    // The company and its website, the same as on the home page.
    ...ORGANIZATION_SCHEMA["@graph"],
    {
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${PAGE}#service` },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "White-label web design, web development, AI solutions and branding",
      serviceType: "White-label web design and development",
      description,
      url: PAGE,
      provider: { "@id": ORGANIZATION_ID },
      audience: { "@type": "BusinessAudience", audienceType: "Agencies" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "White-label services for agencies",
        itemListElement: SERVICES.map(({ name, line, sell }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `White-label ${/^AI/.test(name) ? name : name.toLowerCase()}`,
            description: plain(`${line} ${sell}`),
            provider: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "White-label partnership", item: PAGE },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      mainEntity: PARTNER_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};
