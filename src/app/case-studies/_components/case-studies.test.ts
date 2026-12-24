import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { caseStudies, relatedCaseStudies } from "./case-studies";
import type { CaseStudyData } from "./types";

const root = path.resolve(__dirname, "..");
const folders = readdirSync(root).filter((name) => name.startsWith("case-study-"));
const titleOf = async (folder: string) =>
  `${((await import(`../${folder}/data.ts`)) as { CASE_STUDY: CaseStudyData }).CASE_STUDY.seoTitle} | NeXDev`;

describe("case study titles", () => {
  it.each(folders)("%s: under 60 characters", async (folder) => {
    expect((await titleOf(folder)).length).toBeLessThan(60);
  });

  it("are all different", async () => {
    const titles = await Promise.all(folders.map(titleOf));
    expect(new Set(titles).size).toBe(folders.length);
  });
});

describe("links between case studies", () => {
  it("lists every case study page", () => {
    expect(caseStudies.map((c) => c.href).sort()).toEqual(folders.map((f) => `/case-studies/${f}`).sort());
  });

  it.each(caseStudies.map((c) => c.href))("%s: three others, never itself", (href) => {
    const links = relatedCaseStudies(href).map((c) => c.href);
    expect(new Set(links).size).toBe(3);
    expect(links).not.toContain(href);
  });

  it("links to every case study from at least one other", () => {
    const linked = new Set(caseStudies.flatMap((c) => relatedCaseStudies(c.href).map((r) => r.href)));
    expect(linked.size).toBe(caseStudies.length);
  });

  it("uses pictures that exist", () => {
    for (const c of caseStudies) {
      if (c.image) expect(existsSync(path.resolve(__dirname, "../../../../public", `.${c.image}`))).toBe(true);
    }
  });
});
