import { AA_NON_TEXT_RATIO, AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';

import { PRESETS } from './index';
import { BRONZE_CSS_VARS, BRONZE_TOKENS } from './bronze';

const SITE_HEXES = [
  '#0F1B2D',
  '#C3CCD8',
  '#FFFFFF',
  '#4A5B73',
  '#3A4A62',
  '#1F3A5F',
  '#F4EFE1',
  '#E8C36A',
  '#8C9AAE',
  '#8A6012',
  '#22324A',
  '#18263B',
];

const { light, dark } = BRONZE_TOKENS;

const TEXT_PAIRS: ReadonlyArray<readonly [string, string, string]> = [
  ['light text on paper', light.text, light.background],
  ['light text on cream', light.text, light.surfaceMuted ?? ''],
  ['light secondary text on paper', light.textSecondary, light.background],
  ['light secondary text on cream', light.textSecondary, light.surfaceMuted ?? ''],
  ['heading navy on paper', dark.background, light.background],
  ['on-primary on bronze', BRONZE_TOKENS.onBrand ?? '', BRONZE_TOKENS.primary],
  ['bronze link on paper', BRONZE_TOKENS.primary, light.background],
  ['dark text on field', dark.text, dark.background],
  ['dark text on raised', dark.text, dark.surfaceElevated],
  ['dark text on emph', dark.text, dark.surfaceMuted ?? ''],
  ['heading paper on field', light.background, dark.background],
  ['dark secondary text on field', dark.textSecondary, dark.background],
  ['dark secondary text on raised', dark.textSecondary, dark.surfaceElevated],
  ['dark secondary text on emph', dark.textSecondary, dark.surfaceMuted ?? ''],
  ['dark tertiary text on field', dark.textTertiary ?? '', dark.background],
  ['dark tertiary text on raised', dark.textTertiary ?? '', dark.surfaceElevated],
  ['navy on gold fill', dark.onBrandFill ?? '', dark.brandFill ?? ''],
  ['gold link on field', dark.brandFill ?? '', dark.background],
  ['gold link on raised', dark.brandFill ?? '', dark.surfaceElevated],
  ['success text on paper', light.successText ?? '', light.background],
  ['success text on success fill', light.successText ?? '', light.successFill ?? ''],
  ['light text on success fill', light.text, light.successFill ?? ''],
  ['light secondary text on success fill', light.textSecondary, light.successFill ?? ''],
  ['danger text on paper', light.dangerText ?? '', light.background],
  ['danger text on danger fill', light.dangerText ?? '', light.dangerFill ?? ''],
  ['light text on danger fill', light.text, light.dangerFill ?? ''],
  ['light secondary text on danger fill', light.textSecondary, light.dangerFill ?? ''],
];

const NON_TEXT_PAIRS: ReadonlyArray<readonly [string, string, string]> = [
  ['light border on paper', light.border, light.background],
  ['light focus ring on paper', light.focusRing ?? '', light.background],
  ['dark border on raised', dark.border, dark.surfaceElevated],
  ['dark focus ring on field', dark.focusRing ?? '', dark.background],
];

describe('BRONZE_TOKENS', () => {
  it.each(TEXT_PAIRS)('with %s, reaches AA normal text', (_name, foreground, background) => {
    const ratio = contrastRatio(foreground, background);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(NON_TEXT_PAIRS)('with %s, reaches the 3:1 non-text floor', (_name, foreground, background) => {
    const ratio = contrastRatio(foreground, background);

    expect(ratio).toBeGreaterThanOrEqual(AA_NON_TEXT_RATIO);
  });

  it('with the site type, leads with Jost', () => {
    const expected = "'Jost'";

    const family = BRONZE_TOKENS.typography?.fontFamily ?? '';

    expect(family.startsWith(expected)).toBe(true);
  });

  it('with the site corners, uses a 6px default radius and pill buttons', () => {
    const radii = BRONZE_TOKENS.radii;

    expect(radii).toMatchObject({ md: '6px', pill: '999px' });
  });

  it('with the site motion, eases out on the 0.23,1,0.32,1 curve', () => {
    const expected = [0.23, 1, 0.32, 1];

    const curve = BRONZE_TOKENS.motion?.easings.standard.bezier;

    expect(curve).toEqual(expected);
  });

  it('with the light status roles, carries green and red inks on their own tints', () => {
    const expected = {
      successText: '#24613F',
      successFill: '#E3F0E8',
      dangerText: '#B3261E',
      dangerFill: '#F8E4DD',
    };

    const roles = BRONZE_TOKENS.light;

    expect(roles).toMatchObject(expected);
  });

  it('with the dark roles, keeps the approved values unchanged', () => {
    const expected = {
      background: '#0F1B2D',
      surface: '#0F1B2D',
      surfaceElevated: '#18263B',
      surfaceMuted: '#22324A',
      text: '#F4EFE1',
      textSecondary: '#C3CCD8',
      textTertiary: '#8C9AAE',
      border: '#8C9AAE',
      divider: '#3A4A62',
      focusRing: '#E8C36A',
      brandFill: '#E8C36A',
      onBrandFill: '#0F1B2D',
      dangerText: '#f4978e',
    };

    const roles = BRONZE_TOKENS.dark;

    expect(roles).toEqual(expected);
  });

  it('with the PRESETS map, is registered under the bronze slug', () => {
    const slug = 'bronze';

    const preset = PRESETS[slug];

    expect(preset).toBe(BRONZE_TOKENS);
  });
});

describe('BRONZE_CSS_VARS', () => {
  it.each(SITE_HEXES)('with the site colour %s, emits it as a variable', (hex) => {
    const pattern = new RegExp(`--mc-[a-z-]+: ${hex};`);

    const found = pattern.test(BRONZE_CSS_VARS);

    expect(found).toBe(true);
  });

  it('with light and dark names, puts both blocks on :root', () => {
    const expected = 2;

    const rootBlocks = BRONZE_CSS_VARS.match(/^:root \{/gm) ?? [];

    expect(rootBlocks).toHaveLength(expected);
  });

  it.each([
    '--mc-success-text: #24613F;',
    '--mc-success-fill: #E3F0E8;',
    '--mc-danger-text: #B3261E;',
    '--mc-danger-fill: #F8E4DD;',
  ])('with the light status roles, emits %s', (line) => {
    const css = BRONZE_CSS_VARS;

    expect(css).toContain(line);
  });

  it('with the bronze primary, emits the declared on-primary ink', () => {
    const expected = '--mc-on-primary: #FFFFFF;';

    const css = BRONZE_CSS_VARS;

    expect(css).toContain(expected);
  });
});
