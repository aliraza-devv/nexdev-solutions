import { describe, expect, it } from "vitest";

import { ORGANIZATION_ID } from "@/lib/organization";
import { PARTNER_FAQS } from "./faq-data";
import { PARTNER_SCHEMA } from "./schema";
import { SERVICES } from "./services-data";

const text = JSON.stringify(PARTNER_SCHEMA);
const ofType = (type: string) => PARTNER_SCHEMA["@graph"].filter((node) => node["@type"] === type);

describe("white-label data for search engines", () => {
  it("lists every service and question on the page", () => {
    for (const { name } of SERVICES) expect(text.toLowerCase()).toContain(`white-label ${name.toLowerCase()}`);
    for (const { q } of PARTNER_FAQS) expect(text).toContain(JSON.stringify(q));
  });

  it("points only at details that exist, and ties the service to the company", () => {
    const ids = new Set(PARTNER_SCHEMA["@graph"].map((node) => node["@id"]));
    const used = [...text.matchAll(/\{"@id":"([^"]+)"\}/g)].map((match) => match[1]);
    expect(used.filter((id) => !ids.has(id))).toEqual([]);
    expect(used).toContain(ORGANIZATION_ID);
    for (const type of ["Organization", "WebPage", "Service", "BreadcrumbList", "FAQPage"]) expect(ofType(type)).toHaveLength(1);
  });

  it("has no prices, placeholders or special hyphens", () => {
    expect(text).not.toMatch(/\$\d|\[\[FILL|\u2011|\u2014/);
  });
});
