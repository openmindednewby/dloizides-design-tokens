/**
 * The default {@link Motion} token set — durations + easings shared by every app.
 *
 * Motion is app-agnostic: the same durations and Material-like curves fit every
 * portal, so unlike colour there is ONE shipped default rather than one per preset.
 * `@dloizides/ui-motion` reads this to build its RN `Easing.bezier(...)` map, and a
 * web/CSS consumer can read the `.css` timing-function strings directly.
 *
 * Values only. No RN/`Animated` imports — this package stays framework-agnostic.
 */
import type { Motion } from './types';

/** Durations in ms. `instant` (0) is the reduced-motion collapse target. */
const DURATION_INSTANT = 0;
const DURATION_FAST = 140;
const DURATION_BASE = 200;
const DURATION_SLOW = 300;

export const DEFAULT_MOTION: Motion = {
  durations: {
    instant: DURATION_INSTANT,
    fast: DURATION_FAST,
    base: DURATION_BASE,
    slow: DURATION_SLOW,
  },
  easings: {
    // Symmetric ease for on-screen moves that stay on screen.
    standard: {
      css: 'cubic-bezier(0.2,0,0,1)',
      bezier: [0.2, 0, 0, 1],
    },
    // Fast-in / soft-stop for elements ENTERING the screen.
    decelerate: {
      css: 'cubic-bezier(0,0,0,1)',
      bezier: [0, 0, 0, 1],
    },
    // Soft-start / fast-out for elements LEAVING the screen.
    accelerate: {
      css: 'cubic-bezier(0.3,0,1,1)',
      bezier: [0.3, 0, 1, 1],
    },
  },
};
