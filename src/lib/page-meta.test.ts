import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PAGE_META, pageMetadata } from "./page-meta";

const entries = Object.entries(PAGE_META);

// The owner chose this exact title. Google may cut its last word, the brand
// name, but everything before the "|" is under 60 characters.
const LONGER_TITLES: Record<string, number> = { "/white-label": 65 };

describe("page metadata", () => {
  it.each(entries)("%s: title under 60 characters, description at most 155", (route, meta) => {
    expect(meta.title.length).toBeLessThan(LONGER_TITLES[route] ?? 60);
    expect(meta.title.split(" | ")[0].length).toBeLessThan(60);
    expect(meta.description.length).toBeLessThanOrEqual(155);
  });

  it("gives every page its own title and description", () => {
    expect(new Set(entries.map(([, m]) => m.title)).size).toBe(entries.length);
    expect(new Set(entries.map(([, m]) => m.description)).size).toBe(entries.length);
  });

  it.each(entries)("%s: has its share image on disk", (_path, meta) => {
    expect(existsSync(path.resolve(__dirname, "../../public", `.${meta.image}`))).toBe(true);
  });

  it("points the canonical and share URL at the page itself", () => {
    const meta = pageMetadata("/book-call");
    expect(meta.alternates?.canonical).toBe("/book-call");
    expect(meta.openGraph?.url).toBe("/book-call");
  });
});
