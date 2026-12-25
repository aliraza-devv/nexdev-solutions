// Shared by the services section and the page's data for search engines
// (schema.ts), so the two never drift apart.
type Scene = {
  src: string;
  alt: string;
  // The colour of the wall behind the laptop. The card is painted the same
  // colour, so the photo has no edge and the words sit in the same room.
  wall: string;
  className: string;
  dark?: boolean;
};

export type Service = {
  name: string;
  line: string;
  sell: string;
  wide?: boolean;
  scene?: Scene;
};

// This section is only about what we do: no client names, sites or results.
// The screens in the photos belong to one made-up "your client", first
// designed, then built, then branded.
// \u2011 is a hyphen that keeps its word on one line.
export const SERVICES: Service[] = [
  {
    name: "Web design",
    line: "Pages designed to get your client more leads and sales. You get the Figma file to show them before anything is built.",
    sell: "Websites, landing pages, sales funnels, redesigns and UX audits.",
    wide: true,
    scene: {
      src: "/assets/white-label/service-design.webp",
      alt: "A website design on a laptop, with its headline selected: Your client's new website",
      wall: "#D2D0D0",
      className: "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[440px]",
    },
  },
  {
    name: "Web development",
    line: "Fast, tested builds on the platform your client already uses. From a five-page WordPress site to a full SaaS product.",
    sell: "Website builds, online stores, web apps, SaaS products, site fixes and hacked site cleanup, and finishing AI\u2011built sites.",
    scene: {
      src: "/assets/white-label/service-development.webp",
      alt: "The code of a client's website on a laptop. The first line says: Built by us. Delivered as yours",
      wall: "#F6F6F6",
      className: "aspect-[4/3] lg:aspect-auto lg:h-[370px]",
    },
  },
  {
    name: "AI solutions",
    line: "We audit your client's business first and find where AI can save time, bring in leads or close more sales. Then we build it.",
    sell: "AI audits, custom AI tools, AI chat assistants, workflow automation, review reply automation and lead follow\u2011up.",
  },
  {
    name: "Branding",
    line: "A logo, colours, type and clear guidelines your client can use from day one.",
    sell: "Logo design, visual identity, brand guidelines and social templates.",
    wide: true,
    scene: {
      src: "/assets/white-label/service-branding.webp",
      alt: "A brand sheet on a laptop, with a place for your client's logo, a typeface and a set of colours",
      wall: "#3B3B3C",
      className: "aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[440px]",
      dark: true,
    },
  },
];
