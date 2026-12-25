import { describe, expect, it } from "vitest";

import { MONTH_HOURS, estimate } from "./estimate";

describe("estimate", () => {
  it("costs one full-time month of work at one person's pay", () => {
    expect(estimate({ hours: MONTH_HOURS, pay: 5000 })).toEqual({ salaries: 60000, hours: 1920 });
  });

  it("grows with the hours, past what one person can do", () => {
    expect(estimate({ hours: 320, pay: 5000 })).toEqual({ salaries: 120000, hours: 3840 });
    expect(estimate({ hours: 1000, pay: 5000 })).toEqual({ salaries: 375000, hours: 12000 });
  });

  it("counts part of a month as part of the pay", () => {
    expect(estimate({ hours: 40, pay: 6000 })).toEqual({ salaries: 18000, hours: 480 });
  });

  it("rounds the money to $1,000", () => {
    expect(estimate({ hours: 230, pay: 5500 }).salaries).toBe(95000);
  });
});
