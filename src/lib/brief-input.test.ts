import { describe, expect, it } from "vitest";
import { HONEYPOT, LIMITS, parseBriefInput } from "./brief-input";

const good = {
  name: "Sam Lee",
  email: "info@nexdevsolutions.net",
  website: "myagency.com",
  need: "A landing page.\r\n\r\nIt goes live in May.",
  platform: "WordPress",
  deadline: "",
  links: "",
};
const errorsOf = (body: unknown) => {
  const result = parseBriefInput(body);
  return "errors" in result ? result.errors : {};
};

describe("parseBriefInput", () => {
  it("accepts a brief and keeps its line breaks", () => {
    expect(parseBriefInput(good)).toEqual({
      value: { ...good, need: "A landing page.\n\nIt goes live in May." },
      suspect: false,
    });
  });

  it("asks for each required field in a full sentence", () => {
    const errors = errorsOf({});
    expect(Object.keys(errors).sort()).toEqual(["email", "name", "need", "website"]);
    for (const text of Object.values(errors)) expect(text).toMatch(/^[A-Z].*\.$/);
  });

  it.each(["myagency.com", "www.my-agency.co.uk/work", "https://myagency.com", "http://myagency.io/?a=1"])(
    "takes %s as a website",
    (website) => expect(errorsOf({ ...good, website })).toEqual({}),
  );
  it.each(["my agency", "myagency", "javascript:alert(1)", "https://"])("refuses %s as a website", (website) =>
    expect(errorsOf({ ...good, website }).website).toBeTruthy(),
  );

  it("refuses a bad email and a bad link, and takes several links", () => {
    expect(errorsOf({ ...good, email: "sam@" }).email).toBeTruthy();
    expect(errorsOf({ ...good, links: "see attached" }).links).toBeTruthy();
    expect(errorsOf({ ...good, links: "figma.com/file/1, https://drive.google.com/x" })).toEqual({});
  });

  it("puts one-line fields on one line, so nothing can add an email header", () => {
    const result = parseBriefInput({ ...good, name: "Sam\r\nBcc: someone" });
    expect("value" in result && result.value.name).toBe("Sam Bcc: someone");
  });

  it("drops a platform that is not on the list and limits the length", () => {
    const result = parseBriefInput({ ...good, platform: "Something else" });
    expect("value" in result && result.value.platform).toBe("");
    expect(errorsOf({ ...good, need: "a".repeat(LIMITS.need + 1) }).need).toBeTruthy();
  });

  it("marks a filled hidden box but keeps the brief, and survives a body that is not an object", () => {
    const result = parseBriefInput({ ...good, [HONEYPOT]: "x" });
    expect("value" in result && [result.suspect, result.value.website]).toEqual([true, good.website]);
    for (const body of [null, "x", 4, []]) expect("errors" in parseBriefInput(body)).toBe(true);
  });
});
