import { AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor } from '../contrast';

import { DIGITALKIN_TOKENS } from './digitalkin';
import { PRESETS } from './index';

describe('DIGITALKIN_TOKENS', () => {
  it('carries the Figma brand green and yellow verbatim', () => {
    // From the Figma "Typography & Colors Style Guide" (spec §8). These two values
    // ARE the brand; they are the reason this preset exists.
    expect(DIGITALKIN_TOKENS.primary).toBe('#007E4A');
    expect(DIGITALKIN_TOKENS.accent).toBe('#FFAB00');
  });

  it('declares Geologica as the one and only text family', () => {
    // Spec D21: Geologica for ALL text because it covers Greek. DynaPuff is NOT a
    // text token at all — it exists only inside the wordmark SVG, whose text is
    // converted to paths. A DynaPuff entry here would let a Greek heading pick it
    // up and render half the words in a fallback system font.
    expect(DIGITALKIN_TOKENS.typography?.fontFamily).toContain('Geologica');
    expect(JSON.stringify(DIGITALKIN_TOKENS)).not.toContain('DynaPuff');
  });

  it('uses only valid hex colours', () => {
    const colours = [
      DIGITALKIN_TOKENS.primary,
      DIGITALKIN_TOKENS.secondary,
      DIGITALKIN_TOKENS.accent,
      ...Object.values(DIGITALKIN_TOKENS.light),
      ...Object.values(DIGITALKIN_TOKENS.dark),
    ];

    for (const colour of colours) {
      expect(isHexColor(colour)).toBe(true);
    }
  });

  it('meets WCAG AA for body text on both light surfaces', () => {
    // Accessibility is the product here, not a compliance checkbox — the audience is
    // older users on older phones, frequently outdoors.
    expect(
      contrastRatio(DIGITALKIN_TOKENS.light.text, DIGITALKIN_TOKENS.light.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);

    expect(
      contrastRatio(DIGITALKIN_TOKENS.light.text, DIGITALKIN_TOKENS.light.surface),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('meets WCAG AA for secondary text on both light surfaces', () => {
    expect(
      contrastRatio(DIGITALKIN_TOKENS.light.textSecondary, DIGITALKIN_TOKENS.light.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);

    expect(
      contrastRatio(DIGITALKIN_TOKENS.light.textSecondary, DIGITALKIN_TOKENS.light.surface),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('gives white-on-primary AA contrast, because every button uses it', () => {
    expect(contrastRatio('#FFFFFF', DIGITALKIN_TOKENS.primary)).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT_RATIO,
    );
  });

  it('🔴 does NOT put white text on the brand yellow', () => {
    // #FFAB00 is a light colour. White on it measures well under 2:1 — unreadable.
    // The accent is a HIGHLIGHT (stars, underlines, focus), and any text sitting on
    // it must be the dark ink. This test exists so nobody discovers that by shipping
    // an unreadable button.
    expect(contrastRatio('#FFFFFF', DIGITALKIN_TOKENS.accent)).toBeLessThan(AA_NORMAL_TEXT_RATIO);
    expect(
      contrastRatio(DIGITALKIN_TOKENS.light.text, DIGITALKIN_TOKENS.accent),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('meets WCAG AA for body text in dark mode', () => {
    expect(
      contrastRatio(DIGITALKIN_TOKENS.dark.text, DIGITALKIN_TOKENS.dark.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('is registered in PRESETS under the digitalkin key', () => {
    expect(PRESETS.digitalkin).toBe(DIGITALKIN_TOKENS);
  });
});
