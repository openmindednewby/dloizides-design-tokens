import { AA_NON_TEXT_RATIO, contrastRatio, isHexColor } from './contrast';

const RING_WIDTH_PX = 2;
const RING_OFFSET_PX = 2;

/** Geometry of the one fleet focus ring: a 2 px solid outline drawn 2 px outside the control. */
export const FOCUS_RING = {
  width: RING_WIDTH_PX,
  offset: RING_OFFSET_PX,
  style: 'solid',
} as const;

/** Colours {@link resolveFocusRingColor} chooses from, all for the current mode. */
export interface FocusRingColorInput {
  /** The mode's explicit `focusRing` token; used as-is when set. */
  focusRing?: string;
  /** Brand primary (main step). */
  primary: string;
  /** A lighter brand step, tried when `primary` is too dark for the ground. */
  primaryLight?: string;
  /** Primary text; the last resort, always readable on `background`. */
  text: string;
  /** The ground the ring is drawn on. */
  background: string;
}

/** Outline style keys for the focus ring in `color`. */
export interface FocusRingOutline {
  outlineColor: string;
  outlineOffset: number;
  outlineStyle: typeof FOCUS_RING.style;
  outlineWidth: number;
}

function passesOnGround(color: string | undefined, background: string): color is string {
  return color !== undefined && isHexColor(color) && contrastRatio(color, background) >= AA_NON_TEXT_RATIO;
}

/** The focus-ring colour for one mode: the focusRing token, else the first candidate reaching 3:1 on the ground. */
export function resolveFocusRingColor(input: FocusRingColorInput): string {
  if (input.focusRing) {return input.focusRing;}
  if (!isHexColor(input.background)) {return input.primary;}
  const candidates = [input.primary, input.primaryLight];
  return candidates.find((color) => passesOnGround(color, input.background)) ?? input.text;
}

/** The outline style object for the focus ring in `color`. */
export function focusRingOutline(color: string): FocusRingOutline {
  return {
    outlineColor: color,
    outlineOffset: FOCUS_RING.offset,
    outlineStyle: FOCUS_RING.style,
    outlineWidth: FOCUS_RING.width,
  };
}

interface FocusVisibleTarget {
  matches?: (selector: string) => boolean;
}

/** True when a focus target is keyboard focus; targets that cannot answer count as visible. */
export function isFocusVisible(target: unknown): boolean {
  const candidate = target as FocusVisibleTarget | null | undefined;
  if (typeof candidate?.matches !== 'function') {return true;}
  try {
    return candidate.matches(':focus-visible');
  } catch {
    return true;
  }
}
