import { AA_NON_TEXT_RATIO, AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor } from '../contrast';
import { toCssVars } from '../emit/toCssVars';
import type { ModeColors } from '../types';
import { DEFAULT_CSS_VAR_NAMES } from '../varNames';

import { FLIER_TOKENS } from './flier';
import { PRESETS } from './index';

function surfacesOf(colors: ModeColors): string[] {
  return [colors.background, colors.surface, colors.surfaceElevated];
}

function worstRatio(foreground: string, backgrounds: string[]): number {
  return Math.min(...backgrounds.map((background) => contrastRatio(foreground, background)));
}

describe('FLIER_TOKENS', () => {
  it('with the D7 P-A Ink pick, carries the light palette verbatim', () => {
    const expected = {
      primary: '#4a423c',
      onBrand: '#ffffff',
      accent: '#e9b47f',
      background: '#ebe8e3',
      surface: '#fbfaf8',
      text: '#2f2925',
      textSecondary: '#6f655c',
    };

    const actual = {
      primary: FLIER_TOKENS.primary,
      onBrand: FLIER_TOKENS.onBrand,
      accent: FLIER_TOKENS.accent,
      background: FLIER_TOKENS.light.background,
      surface: FLIER_TOKENS.light.surface,
      text: FLIER_TOKENS.light.text,
      textSecondary: FLIER_TOKENS.light.textSecondary,
    };

    expect(actual).toEqual(expected);
  });

  it('with the Night palette pick, carries the dark palette verbatim', () => {
    const expected = {
      background: '#1c1a17',
      surface: '#25221e',
      surfaceElevated: '#2c2824',
      text: '#f4efe8',
      textSecondary: '#a59a8c',
      brandFill: '#e8dccb',
      onBrandFill: '#1c1a17',
    };

    const { background, surface, surfaceElevated, text, textSecondary, brandFill, onBrandFill } =
      FLIER_TOKENS.dark;

    expect({ background, surface, surfaceElevated, text, textSecondary, brandFill, onBrandFill }).toEqual(
      expected,
    );
  });

  it('with every colour token, uses only valid hex values', () => {
    const colours = [
      FLIER_TOKENS.primary,
      FLIER_TOKENS.secondary,
      FLIER_TOKENS.accent,
      ...Object.values(FLIER_TOKENS.semantic),
      ...Object.values(FLIER_TOKENS.light),
      ...Object.values(FLIER_TOKENS.dark),
    ];

    const invalid = colours.filter((colour) => !isHexColor(colour));

    expect(invalid).toEqual([]);
  });

  it.each(['light', 'dark'] as const)('in %s mode, text and secondary text reach AA on every surface', (mode) => {
    const colors = FLIER_TOKENS[mode];

    const ratios = [colors.text, colors.textSecondary].map((ink) => worstRatio(ink, surfacesOf(colors)));

    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(['light', 'dark'] as const)('in %s mode, the focus ring and border reach 3:1 on every surface', (mode) => {
    const colors = FLIER_TOKENS[mode];

    const ratios = [colors.focusRing ?? '', colors.border].map((ink) => worstRatio(ink, surfacesOf(colors)));

    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(AA_NON_TEXT_RATIO);
  });

  it('with the brand fills, the button label reaches AA in both modes', () => {
    const fills = [
      { ink: FLIER_TOKENS.onBrand ?? '', fill: FLIER_TOKENS.primary },
      { ink: FLIER_TOKENS.dark.onBrandFill ?? '', fill: FLIER_TOKENS.dark.brandFill ?? '' },
    ];

    const ratios = fills.map(({ ink, fill }) => contrastRatio(ink, fill));

    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with semantic.error on the light surfaces, reaches AA as text', () => {
    const backgrounds = surfacesOf(FLIER_TOKENS.light);

    const ratio = worstRatio(FLIER_TOKENS.semantic.error, backgrounds);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with dark.dangerText on the dark surfaces, reaches AA as text', () => {
    const backgrounds = surfacesOf(FLIER_TOKENS.dark);

    const ratio = worstRatio(FLIER_TOKENS.dark.dangerText ?? '', backgrounds);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with the default names, the dark block sets --error to dark.dangerText', () => {
    const darkBlock = toCssVars(FLIER_TOKENS, DEFAULT_CSS_VAR_NAMES).split(':root[data-theme="dark"]')[1] ?? '';

    expect(darkBlock).toContain('--error: #e8826f;');
  });

  it('with the PRESETS map, is registered under the flier slug', () => {
    const slug = 'flier';

    const preset = PRESETS[slug];

    expect(preset).toBe(FLIER_TOKENS);
  });
});
