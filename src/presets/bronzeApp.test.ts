import { AA_NON_TEXT_RATIO, AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';

import { BRONZE_TOKENS } from './bronze';
import { BRONZE_APP_TOKENS } from './bronzeApp';

const { light } = BRONZE_APP_TOKENS;

describe('BRONZE_APP_TOKENS', () => {
  it('with the approved surfaces, sets the grey page, white card and fine line', () => {
    const expected = { background: '#EEF1F5', surface: '#FFFFFF', border: '#DDE3EB', divider: '#DDE3EB', text: '#14243C', controlBorder: '#8492A6' };

    const roles = light;

    expect(roles).toMatchObject(expected);
  });

  it('with the approved shapes, rounds card, panel, row, control and badge', () => {
    const expected = { card: '20px', panel: '16px', row: '12px', control: '999px', badge: '999px' };

    const radii = BRONZE_APP_TOKENS.radii;

    expect(radii).toMatchObject(expected);
  });

  it('with the site preset beside it, leaves the site page, line, corners and font as they were', () => {
    const expected = {
      page: '#FFFFFF',
      line: '#4A5B73',
      divider: '#C3CCD8',
      radii: { xs: '4px', sm: '6px', md: '6px', lg: '8px', pill: '999px' },
      textFont: undefined,
    };

    const site = {
      page: BRONZE_TOKENS.light.background,
      line: BRONZE_TOKENS.light.border,
      divider: BRONZE_TOKENS.light.divider,
      radii: BRONZE_TOKENS.radii,
      textFont: BRONZE_TOKENS.typography?.textFont,
    };

    expect(site).toEqual(expected);
  });

  it.each([
    ['text on the page', light.text, light.background],
    ['second text on the page', light.textSecondary, light.background],
    ['second text on a card', light.textSecondary, light.surface],
    ['label on the main action', light.onBrandFill ?? '', light.brandFill ?? ''],
  ])('with %s, reaches AA normal text', (_name, foreground, background) => {
    const ratio = contrastRatio(foreground, background);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with a control edge on a card, reaches the 3:1 non-text floor', () => {
    const edge = light.controlBorder ?? '';

    const ratio = contrastRatio(edge, light.surface);

    expect(ratio).toBeGreaterThanOrEqual(AA_NON_TEXT_RATIO);
  });
});
