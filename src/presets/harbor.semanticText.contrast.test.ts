import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';

import { HARBOR_TOKENS } from './harbor';

const TINT_ROLES = [
  { role: 'success', text: HARBOR_TOKENS.semantic.successText, tint: HARBOR_TOKENS.semantic.successBg },
  { role: 'warning', text: HARBOR_TOKENS.semantic.warningText, tint: HARBOR_TOKENS.semantic.warningBg },
  { role: 'error', text: HARBOR_TOKENS.semantic.errorText, tint: HARBOR_TOKENS.semantic.errorBg },
] as const;

const LIGHT_GROUNDS = [HARBOR_TOKENS.light.background, HARBOR_TOKENS.light.surface, HARBOR_TOKENS.light.surfaceElevated];

describe('Harbor semantic text tokens', () => {
  it.each(TINT_ROLES)('$role text reads at AA on its tint (light mode)', ({ text, tint }) => {
    expect(contrastRatio(String(text), String(tint))).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(TINT_ROLES)('$role text reads at AA on its tint (dark mode: the status tint stays light)', ({ text, tint }) => {
    const darkModeTint = String(tint);
    expect(contrastRatio(String(text), darkModeTint)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(TINT_ROLES)('$role text reads at AA on every light ground', ({ text }) => {
    const ratios = LIGHT_GROUNDS.map((ground) => contrastRatio(String(text), ground));
    expect(Math.min(...ratios)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('error text is darker than the error fill it replaces on tints', () => {
    const tint = String(HARBOR_TOKENS.semantic.errorBg);
    expect(contrastRatio(HARBOR_TOKENS.semantic.error, tint)).toBeLessThan(AA_NORMAL_TEXT_RATIO);
    expect(contrastRatio(String(HARBOR_TOKENS.semantic.errorText), tint)).toBeGreaterThan(contrastRatio(HARBOR_TOKENS.semantic.error, tint));
  });
});
