/**
 * WCAG 2.1 contrast-ratio maths.
 *
 * Exists so every packaged preset can be *proved* accessible instead of
 * eyeballed. `presets/presets.contrast.test.ts` uses it as a permanent guard:
 * any future edit to a text-role colour that drops it under the AA floor fails
 * the build.
 *
 * This is a deliberate COPY of the same function in `@dloizides/theme-web`, not
 * an import. `@dloizides/design-tokens` ships zero dependencies and zero peers
 * by design — it is framework-agnostic values only — so taking a dependency on
 * a React theming package to borrow ~60 lines of pure arithmetic would invert
 * the layering (theme-web already depends on this package). The duplication is
 * bounded, pure, and pinned by `contrast.test.ts` against external reference
 * pairs, so the two copies cannot silently disagree.
 *
 * The relative-luminance formula is the real one from WCAG 2.1 §"relative
 * luminance" — sRGB channels are linearized through the gamma transfer function
 * before the ITU-R BT.709 weighting. A naive channel average (or an HSL
 * lightness comparison) is NOT equivalent and will silently pass colours that
 * fail in a browser, which is exactly how `#777777` shipped at 4.48:1.
 *
 * @see https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 * @see https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */

/** WCAG 1.4.3 Contrast (Minimum), AA, normal-size text. */
export const AA_NORMAL_TEXT_RATIO = 4.5;
/** WCAG 1.4.3 AA for large text (>=18.66px bold, or >=24px). */
export const AA_LARGE_TEXT_RATIO = 3;
/** WCAG 1.4.11 Non-text Contrast — UI-component boundaries and graphical objects. */
export const AA_NON_TEXT_RATIO = 3;

const SRGB_CHANNEL_MAX = 255;
const GAMMA_LINEAR_THRESHOLD = 0.03928;
const GAMMA_LINEAR_DIVISOR = 12.92;
const GAMMA_OFFSET = 0.055;
const GAMMA_DIVISOR = 1.055;
const GAMMA_EXPONENT = 2.4;

// ITU-R BT.709 luma coefficients, per the WCAG relative-luminance definition.
const LUMA_COEFFICIENT_RED = 0.2126;
const LUMA_COEFFICIENT_GREEN = 0.7152;
const LUMA_COEFFICIENT_BLUE = 0.0722;

/** The +0.05 flare constant in the WCAG contrast-ratio formula. */
const CONTRAST_FLARE = 0.05;

const HEX_RADIX = 16;
const HEX_PAIR_LENGTH = 2;
const HEX_SHORTHAND_LENGTH = 3;
const HEX_FULL_LENGTH = 6;
const CHANNEL_OFFSET_RED = 0;
const CHANNEL_OFFSET_GREEN = 2;
const CHANNEL_OFFSET_BLUE = 4;

/** Strip `#` and expand `#abc` to `aabbcc`, so both notations parse identically. */
function normalizeHexDigits(hex: string): string {
  const clean = hex.trim().replace('#', '').toLowerCase();
  if (clean.length === HEX_SHORTHAND_LENGTH) {
    return [...clean].map((digit) => digit + digit).join('');
  }
  return clean;
}

function parseChannel(digits: string, offset: number): number {
  const pair = digits.slice(offset, offset + HEX_PAIR_LENGTH);
  return parseInt(pair, HEX_RADIX) / SRGB_CHANNEL_MAX;
}

/** Undo the sRGB gamma transfer function for one 0-1 channel. */
function linearizeChannel(channel: number): number {
  if (channel <= GAMMA_LINEAR_THRESHOLD) {
    return channel / GAMMA_LINEAR_DIVISOR;
  }
  return Math.pow((channel + GAMMA_OFFSET) / GAMMA_DIVISOR, GAMMA_EXPONENT);
}

/**
 * True when `value` is an `#rgb` / `#rrggbb` colour this module can score.
 *
 * Tokens may legitimately hold `rgba()` (Harbor's dark border is a white overlay),
 * which has no fixed luminance without knowing the backdrop. The guard uses this
 * to EXCLUDE such values explicitly rather than let them throw or, worse, be
 * silently skipped.
 */
export function isHexColor(value: string): boolean {
  const digits = normalizeHexDigits(value);
  return digits.length === HEX_FULL_LENGTH && /^[0-9a-f]{6}$/.test(digits);
}

/**
 * WCAG relative luminance (0 = black, 1 = white) of an `#rgb` / `#rrggbb` colour.
 *
 * @throws if the value is not a parseable hex colour — a typo must be loud, not
 *   silently scored as black (which would make every ratio look compliant).
 */
export function relativeLuminance(hex: string): number {
  if (!isHexColor(hex)) {
    throw new Error(`relativeLuminance: not a hex colour: ${hex}`);
  }
  const digits = normalizeHexDigits(hex);

  const red = linearizeChannel(parseChannel(digits, CHANNEL_OFFSET_RED));
  const green = linearizeChannel(parseChannel(digits, CHANNEL_OFFSET_GREEN));
  const blue = linearizeChannel(parseChannel(digits, CHANNEL_OFFSET_BLUE));

  return (
    LUMA_COEFFICIENT_RED * red +
    LUMA_COEFFICIENT_GREEN * green +
    LUMA_COEFFICIENT_BLUE * blue
  );
}

/**
 * WCAG contrast ratio between two colours, in the range 1 (identical) to 21
 * (black on white). Order-independent.
 */
export function contrastRatio(foreground: string, background: string): number {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + CONTRAST_FLARE) / (darker + CONTRAST_FLARE);
}

/** True when `foreground` on `background` meets `requiredRatio`. */
export function meetsContrast(
  foreground: string,
  background: string,
  requiredRatio: number,
): boolean {
  return contrastRatio(foreground, background) >= requiredRatio;
}
