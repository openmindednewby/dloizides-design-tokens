/**
 * Pins the derivation against MEASURED reference pairs, not eyeballed ones.
 *
 * Every ratio asserted here was computed from the WCAG 2.1 maths in
 * `contrast.ts`; the numbers are written into the expectations so a change to
 * the derivation cannot quietly re-tune what "accessible" means.
 */
import { AA_NORMAL_TEXT_RATIO, contrastRatio } from './contrast';
import {
  ON_BRAND_DARK_INK,
  ON_BRAND_LIGHT_INK,
  canCarryAccessibleInk,
  onBrandRatio,
  resolveOnBrand,
} from './onBrand';

const RATIO_PRECISION = 2;

/** The exact colour that shipped the live 2.14:1 failure. */
const SKY_BRAND = '#38bdf8';
/** sky-600 — the "deep enough" accent that still fails with white. */
const SKY_600 = '#0284c7';
/** sky-700 — deep enough that white passes. */
const SKY_700 = '#0369a1';

describe('resolveOnBrand', () => {
  it('picks dark ink for the pale brand blue that shipped the live failure', () => {
    expect(resolveOnBrand(SKY_BRAND)).toBe(ON_BRAND_DARK_INK);
  });

  it('does NOT fall back to white for a pale brand', () => {
    // The whole defect in one assertion: the old default was white here.
    expect(resolveOnBrand(SKY_BRAND)).not.toBe(ON_BRAND_LIGHT_INK);
  });

  it('picks light ink for a deep brand where white genuinely wins', () => {
    expect(resolveOnBrand(SKY_700)).toBe(ON_BRAND_LIGHT_INK);
  });

  it('honours an explicit ink rather than overriding a design decision', () => {
    expect(resolveOnBrand(SKY_BRAND, '#123456')).toBe('#123456');
  });

  it('honours an explicit ink even when it is the failing white', () => {
    // Deliberate: the preset guard MEASURES explicit values, so a bad one fails
    // CI. Silently rewriting it here would hide the author's mistake instead.
    expect(resolveOnBrand(SKY_BRAND, ON_BRAND_LIGHT_INK)).toBe(ON_BRAND_LIGHT_INK);
  });

  it('falls back to light ink only for an unmeasurable non-hex brand', () => {
    expect(resolveOnBrand('rgba(255,255,255,0.06)')).toBe(ON_BRAND_LIGHT_INK);
  });
});

describe('onBrandRatio — measured reference pairs', () => {
  it.each([
    [SKY_BRAND, ON_BRAND_DARK_INK, 8.83],
    [SKY_700, ON_BRAND_LIGHT_INK, 5.93],
    ['#4f46e5', ON_BRAND_LIGHT_INK, 6.29],
    ['#005f73', ON_BRAND_LIGHT_INK, 7.28],
    ['#007E4A', ON_BRAND_LIGHT_INK, 5.14],
    ['#FFAB00', ON_BRAND_DARK_INK, 9.98],
  ])('%s resolves to %s at the documented ratio', (brand, ink, ratio) => {
    expect(resolveOnBrand(brand)).toBe(ink);
    expect(onBrandRatio(brand)).toBeCloseTo(ratio, RATIO_PRECISION);
  });

  it('returns null for a brand whose luminance is not fixed', () => {
    expect(onBrandRatio('rgba(0,0,0,0.5)')).toBeNull();
  });

  it('returns null when the explicit ink is not measurable, rather than guessing a ratio', () => {
    expect(onBrandRatio(SKY_700, 'rgba(255,255,255,0.9)')).toBeNull();
  });
});

describe('the failing pairs this module exists to prevent', () => {
  it.each([
    [SKY_BRAND, 2.14],
    [SKY_600, 4.1],
  ])('white on %s measures %s:1 and fails AA', (brand, ratio) => {
    const measured = contrastRatio(ON_BRAND_LIGHT_INK, brand);
    expect(measured).toBeCloseTo(ratio, RATIO_PRECISION);
    expect(measured).toBeLessThan(AA_NORMAL_TEXT_RATIO);
  });

  it('derives an AA-passing ink for both of them', () => {
    expect(canCarryAccessibleInk(SKY_BRAND)).toBe(true);
    expect(canCarryAccessibleInk(SKY_600)).toBe(true);
    expect(onBrandRatio(SKY_600)).toBeCloseTo(4.62, RATIO_PRECISION);
  });
});

describe('canCarryAccessibleInk', () => {
  it('reports the mid-luminance band that NO ink can rescue', () => {
    // #008d5c peaks at 4.47:1 against its best ink — a fill-side defect, not a
    // foreground-side one. Reported as false rather than rounded up to AA.
    expect(canCarryAccessibleInk('#008d5c')).toBe(false);
    expect(onBrandRatio('#008d5c')).toBeCloseTo(4.47, RATIO_PRECISION);
  });

  it('is false for an unmeasurable colour rather than optimistically true', () => {
    expect(canCarryAccessibleInk('rgba(0,0,0,0.5)')).toBe(false);
  });
});
