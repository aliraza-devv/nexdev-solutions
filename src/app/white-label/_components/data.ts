import { SADDAM } from "./facts";

// Content for the white-label page. Every number and quote here comes from the
// site's own case studies, testimonials and reviews.

export type PartnerVideo = {
  id: string;
  name: string;
  role: string;
  quote: string;
  src: string;
  poster: string;
  // A few silent seconds of the same recording, for the moving preview.
  clip: string;
  // How long the full video is, as shown on the button.
  length: string;
  // Width / height of the recording, so the player keeps its shape.
  ratio: number;
};

// The words in the first section and on the booking page.
export const SADDAM_QUOTE =
  "We've been using their services as a white-label service. So far it's working well for us and our clients.";

// Null unless he is named, because the recording shows his face.
export const SADDAM_VIDEO: PartnerVideo | null = SADDAM.named
  ? {
      id: "saddam",
      name: SADDAM.name,
      role: SADDAM.role,
      quote: SADDAM_QUOTE,
      src: "/assets/TESTIMONIALS/Saddam.mp4",
      poster: "/assets/TESTIMONIALS/posters/saddam.webp",
      // Starts where he says "we've been using his service as a white label".
      clip: "/assets/white-label/clips/saddam.mp4",
      length: "1:26",
      ratio: 9 / 16,
    }
  : null;

// The same recording for the wide picture under his quote: sharper, and cut so
// the words he says stay in view. saddam-room.webp in white-label.css is made
// from the same frame.
export const SADDAM_WIDE = {
  poster: "/assets/white-label/saddam-wide.webp",
  clip: "/assets/white-label/clips/saddam-wide.mp4",
};

// Real sites we shipped, blurred so no client name, logo or headline can be
// read. To show our own demo builds instead, swap the files here.
// [[FILL: list of own demo build screenshots]]
export const WALL_SHOTS = Array.from({ length: 9 }, (_, i) => `/assets/white-label/wall-${i + 1}.webp`);
