"use client";

import { useEffect, useSyncExternalStore } from "react";

// Laying out this whole page at once froze slow phones for seconds on a first
// visit. So the sections below the first screens start asleep: the browser
// skips them until they are near the screen (see data-asleep in
// white-label.css). This wakes them one at a time, top to bottom, whenever the
// phone has nothing else to do, and the page is back to normal soon after.
//
// They only sleep on a fresh visit from the top. A reload, the back button or a
// link to a section needs the page's real height from the start. The script runs
// while the page is still being read, before anything is laid out, and it never
// runs when someone comes from another page of the site.
const SLEEP =
  "(function(m){var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='navigate'&&!location.hash)m.setAttribute('data-asleep','')})(document.currentScript.parentElement)";

const noChange = () => () => {};

export default function LateSections() {
  // True on the server and while the page starts up, false after that.
  const starting = useSyncExternalStore(noChange, () => false, () => true);

  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".wl-page[data-asleep]");
    if (!page) return;
    const asleep = [...page.querySelectorAll<HTMLElement>(":scope > section, :scope > footer")];
    let frame = 0;
    let idle = 0;
    // Safari has no idle callback.
    const hasIdle = typeof window.requestIdleCallback === "function";

    const stop = () => {
      cancelAnimationFrame(frame);
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      document.removeEventListener("click", onClick, true);
    };
    const wakeAll = () => {
      stop();
      page.removeAttribute("data-asleep");
    };
    const wakeNext = () => {
      const section = asleep.shift();
      if (!section) return wakeAll();
      section.setAttribute("data-awake", "");
      queue();
    };
    // One section per frame, so each is a small piece of work of its own.
    const queue = () => {
      frame = requestAnimationFrame(() => {
        idle = hasIdle ? window.requestIdleCallback(wakeNext, { timeout: 1000 }) : window.setTimeout(wakeNext, 60);
      });
    };
    // Links to a section measure the page, so everything has to be up first.
    function onClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href*="#"]')) wakeAll();
    }

    document.addEventListener("click", onClick, true);
    queue();
    return stop;
  }, []);

  return starting ? <script dangerouslySetInnerHTML={{ __html: SLEEP }} /> : null;
}
