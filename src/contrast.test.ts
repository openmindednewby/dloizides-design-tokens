/**
 * Tests for the contrast calculator ITSELF.
 *
 * The preset guard is only as trustworthy as this maths, so the calculator is
 * pinned against externally-known reference pairs before it is used to judge any
 * token. If these drift, the guard is wrong and every "compliant" claim built on
 * it is void.
 */
import {
  AA_LARGE_TEXT_RATIO,
  AA_NORMAL_TEXT_RATIO,
  contrastRatio,
  isHexColor,
  meetsContrast,
  relativeLuminance,
} from './contrast';

const RATIO_PRECISION = 2;
const LUMINANCE_PRECISION = 3;
const GREY_LUMINANCE = 0.2159;
const WHITE = '#ffffff';
const BLACK = '#000000';
const REFERENCE_PASS_GREY = '#767676';
const REFERENCE_FAIL_GREY = '#777777';
const LARGE_TEXT_ONLY_GREY = '#949494';

describe('relativeLuminance', () => {
  it('returns 0 for black and 1 for white', () => {
    expect(relativeLuminance(BLACK)).toBeCloseTo(0, RATIO_PRECISION);
    expect(relativeLuminance(WHITE)).toBeCloseTo(1, RATIO_PRECISION);
  });

  it('linearizes sRGB rather than averaging channels', () => {
    // A naive (r+g+b)/3/255 average of #808080 gives 0.502. The correct WCAG
    // luminance is ~0.2159 — this assertion is what makes the guard meaningful,
    // because a channel-average implementation would pass every other test here
    // while silently mis-scoring exactly the mid-greys this package cares about.
    expect(relativeLuminance('#808080')).toBeCloseTo(GREY_LUMINANCE, LUMINANCE_PRECISION);
  });

  it('treats shorthand and full hex identically, with or without #', () => {
    expect(relativeLuminance('#fff')).toBe(relativeLuminance(WHITE));
    expect(relativeLuminance('ABCDEF')).toBe(relativeLuminance('#abcdef'));
  });

  it('throws on a non-hex value instead of scoring it as black', () => {
    expect(() => relativeLuminance('rgba(255, 255, 255, .09)')).toThrow(/not a hex colour/);
    expect(() => relativeLuminance('#12345')).toThrow(/not a hex colour/);
  });
});

describe('isHexColor', () => {
  it('accepts the notations the presets actually use', () => {
    expect(isHexColor('#ffffff')).toBe(true);
    expect(isHexColor('#fff')).toBe(true);
    expect(isHexColor('ABCDEF')).toBe(true);
  });

  it('rejects the rgba() form so the guard can exclude it deliberately', () => {
    expect(isHexColor('rgba(255, 255, 255, .09)')).toBe(false);
    expect(isHexColor('#12345')).toBe(false);
  });
});

describe('contrastRatio', () => {
  it('matches the known black-on-white extreme of 21:1', () => {
    expect(contrastRatio(BLACK, WHITE)).toBeCloseTo(21, RATIO_PRECISION);
  });

  it('returns 1 for a colour against itself', () => {
    expect(contrastRatio('#005f73', '#005f73')).toBeCloseTo(1, RATIO_PRECISION);
  });

  it('reproduces the reference greys either side of the AA floor', () => {
    // #767676 is the canonical darkest grey that PASSES AA on white; #777777 is
    // one step lighter and fails. Reproducing both proves the maths is exact
    // enough to adjudicate a 0.06 margin, which is the whole point — #777777 is
    // the precise value this package shipped in two presets.
    expect(contrastRatio(REFERENCE_PASS_GREY, WHITE)).toBeCloseTo(4.54, RATIO_PRECISION);
    expect(contrastRatio(REFERENCE_FAIL_GREY, WHITE)).toBeCloseTo(4.48, RATIO_PRECISION);
    expect(meetsContrast(REFERENCE_PASS_GREY, WHITE, AA_NORMAL_TEXT_RATIO)).toBe(true);
    expect(meetsContrast(REFERENCE_FAIL_GREY, WHITE, AA_NORMAL_TEXT_RATIO)).toBe(false);
  });

  it('is order-independent', () => {
    expect(contrastRatio(REFERENCE_PASS_GREY, WHITE)).toBeCloseTo(
      contrastRatio(WHITE, REFERENCE_PASS_GREY),
      RATIO_PRECISION,
    );
  });
});

describe('meetsContrast', () => {
  it('passes a value that clears large-text but not normal-text AA', () => {
    // #949494 on white is ~3.07:1 — compliant as large text, not as body text.
    expect(meetsContrast(LARGE_TEXT_ONLY_GREY, WHITE, AA_LARGE_TEXT_RATIO)).toBe(true);
    expect(meetsContrast(LARGE_TEXT_ONLY_GREY, WHITE, AA_NORMAL_TEXT_RATIO)).toBe(false);
  });

  it('treats a ratio exactly on the threshold as passing', () => {
    expect(meetsContrast(BLACK, BLACK, 1)).toBe(true);
  });
});
