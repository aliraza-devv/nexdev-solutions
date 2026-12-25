// The sums behind the savings calculator (Savings.tsx).

/** What one full-time person works in a month: 4 weeks of 40 hours. */
export const MONTH_HOURS = 160;

export type Workload = {
  /** Hours of work the agency would hand to us in a month. */
  hours: number;
  /** What one full-time person is paid a month, in dollars. */
  pay: number;
};

// Both answers are for a year.
// Money: what the same hours cost in salaries. It leaves out our own price, so
// the page must never call it the difference between a hire and us. Rounded to
// $1,000, because it's an estimate.
// Hours: the work that leaves the agency's own team.
export function estimate({ hours, pay }: Workload) {
  return {
    salaries: Math.round(((hours / MONTH_HOURS) * pay * 12) / 1000) * 1000,
    hours: hours * 12,
  };
}
