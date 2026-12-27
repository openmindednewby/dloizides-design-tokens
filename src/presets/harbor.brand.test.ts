import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';
import { resolveOnBrand } from '../onBrand';

import { HARBOR_TOKENS } from './harbor';

const SKY_BRAND = '#38bdf8';
const SKY_BRAND_RING = 'rgba(56, 189, 248, .16)';
const LIGHT_GROUNDS = [HARBOR_TOKENS.light.background, HARBOR_TOKENS.light.surface, HARBOR_TOKENS.light.surfaceElevated];

describe('HARBOR_TOKENS brand', () => {
  it('with the D-MC-9 owner pick, primary, secondary and accent are the sky blue', () => {
    const brandRoles = [HARBOR_TOKENS.primary, HARBOR_TOKENS.secondary, HARBOR_TOKENS.accent];

    expect(brandRoles).toEqual([SKY_BRAND, SKY_BRAND, SKY_BRAND]);
  });

  it('with the sky brand, the focus ring is the brand at 16 percent', () => {
    const ring = HARBOR_TOKENS.extensions?.brand?.ring;

    expect(ring).toBe(SKY_BRAND_RING);
  });

  it.each([
    ['primary', HARBOR_TOKENS.primary],
    ['press', String(HARBOR_TOKENS.extensions?.brand?.press)],
  ])('with the derived on-brand ink on the %s fill, reads at AA', (_role, fill) => {
    const ratio = contrastRatio(resolveOnBrand(fill, HARBOR_TOKENS.onBrand), fill);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with info used as text, reads at AA on every light ground', () => {
    const worst = Math.min(...LIGHT_GROUNDS.map((ground) => contrastRatio(HARBOR_TOKENS.semantic.info, ground)));

    expect(worst).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with the brand soft tint behind body text, the ink reads at AA', () => {
    const soft = String(HARBOR_TOKENS.extensions?.brand?.soft);

    const ratio = contrastRatio(HARBOR_TOKENS.light.text, soft);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});
