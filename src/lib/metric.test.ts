import { describe, expect, it } from "vitest";
import { formatMetric, parseMetric } from "./metric";

describe("parseMetric", () => {
  it.each(["407", "54%", "26X", "70+", "60 Days", "2 Weeks", "4.2%", "$142K", "$63", "7.1K+"])(
    "puts %s back together exactly",
    (value) => {
      const parts = parseMetric(value)!;
      expect(formatMetric(parts, parts.number)).toBe(value);
    },
  );

  it("returns null when there is no number to count", () => {
    expect(parseMetric("")).toBeNull();
    expect(parseMetric("Critical")).toBeNull();
  });
});
