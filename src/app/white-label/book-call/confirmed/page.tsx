import type { Metadata } from "next";

// The same thank-you page as /book-call/confirmed. It has its own address so
// partner calls can be counted apart from normal calls, also for visitors who
// refused cookies.
export { default } from "../../../book-call/confirmed/page";

export const metadata: Metadata = {
  title: "You're Booked | NeXDev Solutions",
  robots: { index: false },
};
