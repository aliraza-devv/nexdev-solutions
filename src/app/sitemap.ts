import type { MetadataRoute } from "next";
import PAGE_DATES from "@/lib/page-dates.json";

const BASE_URL = "https://www.nexdevsolutions.net";

// The pages listed here, and when each one last changed, are in
// src/lib/page-dates.json (see scripts/page-dates.mjs). The old root ("/") was
// retired once this site (formerly at /landing-page) took over as the real
// homepage - see src/app/page.legacy.js for that disabled page.
// book-call/confirmed is a thank-you page with no standalone SEO value, and
// /sync-method-3d redirects to /sync-method, so neither is listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGE_DATES).map(([path, { lastModified }]) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
