import { toUiTheme, TEXT_LINK_SCALE, UI_DEEP_STEP, UI_MAIN_STEP } from './toUiTheme';
import { HARBOR_TOKENS } from '../presets';
import type { DesignTokens } from '../types';

const WHITE = '#ffffff';
const INK = '#0f172a';

function withPrimary(primary: string): DesignTokens {
  return { ...HARBOR_TOKENS, primary, light: { ...HARBOR_TOKENS.light, background: WHITE, text: INK } };
}

function withWarningText(warningText: string | undefined): DesignTokens {
  return { ...HARBOR_TOKENS, semantic: { ...HARBOR_TOKENS.semantic, warningText } };
}

describe('toUiTheme semantic deep step', () => {
  it('with a warningText role, carries it at the deep step', () => {
    const tokens = withWarningText('#7a4504');

    const warning = toUiTheme(tokens).semantic.warning;

    expect(warning[UI_DEEP_STEP]).toBe('#7a4504');
  });

  it('without a warningText role, keeps the base colour at the deep step', () => {
    const tokens = withWarningText(undefined);

    const warning = toUiTheme(tokens).semantic.warning;

    expect(warning[UI_DEEP_STEP]).toBe(tokens.semantic.warning);
  });
});

describe('toUiTheme textLink scale', () => {
  it('with a primary below 4.5:1 on the background, uses the text colour', () => {
    const tokens = withPrimary('#38bdf8');

    const link = toUiTheme(tokens).palette[TEXT_LINK_SCALE];

    expect(link[UI_MAIN_STEP]).toBe(INK);
  });

  it('with a primary that clears 4.5:1 on the background, uses the primary', () => {
    const tokens = withPrimary('#0e7490');

    const link = toUiTheme(tokens).palette[TEXT_LINK_SCALE];

    expect(link[UI_MAIN_STEP]).toBe('#0e7490');
  });

  it('with a primary that is not a hex colour, keeps the primary', () => {
    const tokens = withPrimary('rgb(56, 189, 248)');

    const link = toUiTheme(tokens).palette[TEXT_LINK_SCALE];

    expect(link[UI_MAIN_STEP]).toBe('rgb(56, 189, 248)');
  });

  it('with a background that is not a hex colour, keeps the primary', () => {
    const tokens = { ...withPrimary('#38bdf8'), light: { ...HARBOR_TOKENS.light, background: 'white' } };

    const link = toUiTheme(tokens).palette[TEXT_LINK_SCALE];

    expect(link[UI_MAIN_STEP]).toBe('#38bdf8');
  });
});
