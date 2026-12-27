/**
 * DERIVE the foreground that sits on a brand-filled surface, instead of
 * defaulting it to white.
 *
 * WHY THIS EXISTS
 * ---------------
 * This package already shipped the WCAG maths (`contrast.ts`) and an optional
 * `onBrand` slot, and it still shipped a live AA failure: white on `#38bdf8` at
 * **2.14:1** on a production primary button. The slot was optional *with a white
 * default*, so the safe path required opting in and the default was the failing
 * one. An optional safety feature with an unsafe default is not a safety
 * feature — it is a trap that reads as protection in review.
 *
 * The same pair was then hand-patched five separate times across the codebase
 * (three IdentityService controllers, one of them inside a verification EMAIL
 * where CSS cannot be patched after sending, plus `wwwroot/signin/`). One of
 * those patches carries the comment "See AccountController for the same pair" —
 * a code comment doing a shared token's job. That is the recurrence this module
 * ends: the correct value is now what you get by doing nothing.
 *
 * WHY DERIVATION AND NOT A REQUIRED FIELD
 * ---------------------------------------
 * Making `onBrand` required would be a compile-time break for every consumer and
 * every preset author on a published, adopted interface — and it would push the
 * decision back onto exactly the caller who already got it wrong five times.
 * Derivation is non-breaking, and it fixes the DEFAULT, which is where the
 * defect actually lives. The explicit slot is kept (see `explicit` below) so an
 * author who has a considered brand ink can still state it; it is honoured, and
 * the preset guard measures it rather than trusting it.
 *
 * THE TWO CANDIDATE INKS
 * ----------------------
 * A brand fill in this system is always either light enough to want dark ink or
 * dark enough to want light ink, so two candidates cover the space:
 * measured against `#38bdf8`, dark ink scores **8.83:1** where white scores
 * 2.14:1. Note that even the "deep" brand blue `#0284c7` fails with white
 * (4.10:1) — picking a darker brand is NOT a reliable fix, which is why the
 * FOREGROUND has to be the derived half of the pair.
 */
import { AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor } from './contrast';

/**
 * Light ink for a dark/saturated brand fill. Also the last-resort value when the
 * brand colour is not a measurable hex (see {@link resolveOnBrand}).
 */
export const ON_BRAND_LIGHT_INK = '#ffffff';

/**
 * Dark ink for a pale brand fill.
 *
 * Not pure black: a near-black navy carries the brand's own hue, so a pale-blue
 * button reads as designed rather than as a default. Measured 8.83:1 on
 * `#38bdf8` and 9.98:1 on `#FFAB00`.
 */
export const ON_BRAND_DARK_INK = '#03121f';

/**
 * The best available foreground for content sitting ON `background`.
 *
 * Resolution order:
 * 1. `explicit` — an author's stated brand ink is honoured as given. It is NOT
 *    silently replaced, because overriding a deliberate design decision behind
 *    the author's back is its own class of bug; the preset contrast guard
 *    measures it instead, so a bad explicit value fails CI rather than shipping.
 * 2. A non-hex `background` (e.g. `rgba()`) has no fixed luminance without
 *    knowing what it composites over, so no ratio can be computed. Returns
 *    {@link ON_BRAND_LIGHT_INK} as an unavoidable last resort — documented and
 *    pinned by a test, rather than being the unexamined default for everything.
 * 3. Otherwise the higher-contrast of the two candidate inks, measured with the
 *    WCAG 2.1 maths in `contrast.ts`.
 *
 * Exported from the package root so consumers that let USERS supply a brand
 * colour at runtime (per-tenant branding endpoints) can derive the matching
 * foreground with the same maths that guards the shipped presets — the runtime
 * path is how an AA failure re-enters a codebase whose static presets all pass.
 */
export function resolveOnBrand(background: string, explicit?: string): string {
  if (explicit !== undefined) {
    return explicit;
  }
  if (!isHexColor(background)) {
    return ON_BRAND_LIGHT_INK;
  }
  const lightRatio = contrastRatio(ON_BRAND_LIGHT_INK, background);
  const darkRatio = contrastRatio(ON_BRAND_DARK_INK, background);
  return darkRatio > lightRatio ? ON_BRAND_DARK_INK : ON_BRAND_LIGHT_INK;
}

/**
 * The contrast ratio the derived foreground achieves on `background`, or `null`
 * when `background` is not measurable.
 *
 * Exists so a consumer can ASSERT the pair rather than assume it. Some brand
 * colours cannot carry an AA foreground in either direction — `#008d5c` peaks at
 * 4.47:1 against its best ink — and the only honest answer there is the number,
 * not a boolean that rounds a near-miss up to "compliant".
 */
export function onBrandRatio(background: string, explicit?: string): number | null {
  if (!isHexColor(background)) {
    return null;
  }
  const foreground = resolveOnBrand(background, explicit);
  if (!isHexColor(foreground)) {
    return null;
  }
  return contrastRatio(foreground, background);
}

/**
 * True when `background` can carry an AA-passing foreground at all.
 *
 * A brand colour in the mid-luminance band fails against BOTH inks. Such a
 * colour is not fixable by choosing a better foreground — it needs the fill
 * itself to move — so this distinguishes "we picked the wrong ink" from "no ink
 * works", which are different bugs with different owners.
 */
export function canCarryAccessibleInk(background: string): boolean {
  const ratio = onBrandRatio(background);
  return ratio !== null && ratio >= AA_NORMAL_TEXT_RATIO;
}
