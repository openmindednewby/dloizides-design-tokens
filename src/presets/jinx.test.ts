import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';

import { PRESETS } from './index';
import { JINX_TOKENS } from './jinx';

describe('JINX_TOKENS', () => {
  it('with palette B round 3, carries the light roles verbatim', () => {
    const expected = {
      background: '#FFFFFF',
      surfaceMuted: '#C8C8C8',
      divider: '#C8C8C8',
      border: '#7A7A7A',
      text: '#343434',
      textSecondary: '#555555',
      focusRing: '#343434',
    };

    const { background, surfaceMuted, divider, border, text, textSecondary, focusRing } = JINX_TOKENS.light;

    expect({ background, surfaceMuted, divider, border, text, textSecondary, focusRing }).toEqual(expected);
  });

  it('with palette B round 3, carries the dark roles verbatim', () => {
    const expected = {
      background: '#343434',
      surfaceMuted: '#5A5A5A',
      divider: '#7A7A7A',
      border: '#A0A0A0',
      text: '#F3F3F3',
      textSecondary: '#C8C8C8',
      focusRing: '#F3F3F3',
      brandFill: '#F3F3F3',
      onBrandFill: '#343434',
    };

    const { background, surfaceMuted, divider, border, text, textSecondary, focusRing, brandFill, onBrandFill } =
      JINX_TOKENS.dark;

    expect({ background, surfaceMuted, divider, border, text, textSecondary, focusRing, brandFill, onBrandFill }).toEqual(
      expected,
    );
  });

  it('with the light primary, the label on it is the palette on-primary', () => {
    const expected = { primary: '#343434', onBrand: '#F3F3F3' };

    const actual = { primary: JINX_TOKENS.primary, onBrand: JINX_TOKENS.onBrand };

    expect(actual).toEqual(expected);
  });

  it.each(['light', 'dark'] as const)('in %s mode, ink on the chart plate reaches AA', (mode) => {
    const { text, surfaceMuted } = JINX_TOKENS[mode];

    const ratio = contrastRatio(text, surfaceMuted ?? '');

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(['light', 'dark'] as const)('in %s mode, every surface and the plate stay neutral grey', (mode) => {
    const { background, surface, surfaceElevated, surfaceMuted } = JINX_TOKENS[mode];

    const tinted = [background, surface, surfaceElevated, surfaceMuted ?? ''].filter(
      (hex) => !/^#([0-9A-F]{2})\1\1$/.test(hex),
    );

    expect(tinted).toEqual([]);
  });

  it('with the PRESETS map, is registered under the jinx slug', () => {
    const slug = 'jinx';

    const preset = PRESETS[slug];

    expect(preset).toBe(JINX_TOKENS);
  });
});
