"use client";

import { useEffect } from "react";
import { preconnect, preload } from "react-dom";
import { emitGenerateLead, type FormName } from "@/lib/track";

// Lives outside the hook because Cal keeps its listeners when a visitor leaves
// a booking page and comes back. One booking must only ever count as one lead.
// The redirect after a booking is a full page load, which resets it.
let handled = false;

// Cal.com's inline-embed loader is vanilla JS that defines window.Cal and
// injects app.cal.com's own script tag - kept byte-for-byte as provided,
// just wrapped in an effect so it runs client-side after the target div
// exists. The `container.childElementCount` guard stops React 18 dev
// Strict Mode's double-effect-invoke from mounting the calendar twice.
function useCalEmbed(calLink: string, formName: FormName, confirmedPath: string, cameFrom?: string) {
  useEffect(() => {
    const container = document.getElementById("my-cal-inline-discovery-call");
    if (!container || container.childElementCount > 0) return;

    (function (C: any, A: string, L: string) {
      const p = function (a: any, ar: any) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function (...args: any[]) {
          const cal = C.Cal;
          const ar = args;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function (...apiArgs: any[]) {
              p(api, apiArgs);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    const Cal = (window as any).Cal;
    Cal("init", "discovery-call", { origin: "https://app.cal.com" });
    Cal.config = Cal.config || {};
    Cal.config.forwardQueryParams = true;

    Cal.ns["discovery-call"]("inline", {
      elementOrSelector: "#my-cal-inline-discovery-call",
      // theme: "dark" forces Cal's own page background dark end-to-end,
      // matching the cal-brand dark var below - without it, Cal defaults
      // to a light page background around the calendar itself, which is
      // the white strip showing above/below the dark card.
      config: {
        layout: "month_view",
        useSlotsViewOnSmallScreen: "true",
        theme: "dark",
        // Cal.com hands this back with the booking, so the owner's "New booking"
        // email can say which page it came from. Always a fixed path, never
        // anything about the visitor.
        ...(cameFrom ? { "metadata[cameFrom]": cameFrom } : {}),
      },
      calLink,
    });

    Cal.ns["discovery-call"]("ui", {
      cssVarsPerTheme: {
        light: { "cal-brand": "#292929" },
        dark: { "cal-brand": "#fafafa" },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });

    // Send them to our own confirmation page once a booking actually goes
    // through, instead of leaving them looking at Cal's own success screen
    // inside the embed. Cal.com marks bookingSuccessful as deprecated in
    // favour of bookingSuccessfulV2, so listen to both: if Cal ever removes
    // the old one, lead tracking and this redirect keep working. The guard
    // makes sure a booking that fires both messages is handled once.
    const onBooked = () => {
      if (handled) return;
      handled = true;
      emitGenerateLead(formName, "booked_call");
      window.location.href = confirmedPath;
    };
    Cal.ns["discovery-call"]("on", { action: "bookingSuccessfulV2", callback: onBooked });
    Cal.ns["discovery-call"]("on", { action: "bookingSuccessful", callback: onBooked });
  }, [calLink, formName, confirmedPath, cameFrom]);
}

// The booking calendar, shared by /book-call and the white-label page's own
// booking page. Pass cameFrom to tag bookings with the page they came from, and
// calLink to show another Cal.com event than the free discovery call. formName
// and confirmedPath keep the bookings of each page apart in the statistics.
export default function CalendarEmbed({
  cameFrom,
  calLink = "nexdevsolutions/discovery-call",
  formName = "book_call",
  confirmedPath = "/book-call/confirmed",
}: {
  cameFrom?: string;
  calLink?: string;
  formName?: FormName;
  confirmedPath?: string;
}) {
  // These go into the page's <head> on the server, so the browser starts talking
  // to Cal.com while our own scripts are still loading. The embed itself is still
  // started by useCalEmbed below.
  preconnect("https://app.cal.com");
  preload("https://app.cal.com/embed/embed.js", { as: "script" });
  useCalEmbed(calLink, formName, confirmedPath, cameFrom);

  // No fixed height here on purpose: Cal's own embed script sets the iframe's
  // height. cal-box (globals.css) only reserves roughly that height up front,
  // so nothing below jumps when it arrives. bg-[#1a1a1a] matches Cal's own dark
  // card colour, so the wait reads as "still loading", not "broken".
  return (
    <div
      id="my-cal-inline-discovery-call"
      style={{ width: "100%", overflow: "auto" }}
      className="cal-box rounded-2xl border border-black/[0.06] bg-[#1a1a1a] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.15)]"
    />
  );
}
