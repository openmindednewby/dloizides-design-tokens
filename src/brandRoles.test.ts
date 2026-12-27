import { brandRolePairs, brandRoles } from './brandRoles';
import { ON_BRAND_DARK_INK, ON_BRAND_LIGHT_INK } from './onBrand';

const BRIGHT = '#38bdf8';
const STRONG = '#0a7aac';
const PRECISION = 2;

describe('brandRoles', () => {
  it('with a pale bright and a deep strong, gives dark ink on bright and light ink on strong', () => {
    const roles = brandRoles(BRIGHT, STRONG);

    expect(roles).toEqual({
      brandBright: BRIGHT,
      onBrandBright: ON_BRAND_DARK_INK,
      brandStrong: STRONG,
      onBrandStrong: ON_BRAND_LIGHT_INK,
    });
  });
});

describe('brandRolePairs', () => {
  it('with one ground, lists both fills and the strong words on that ground with their ratios', () => {
    const roles = brandRoles(BRIGHT, STRONG);

    const pairs = brandRolePairs(roles, { card: '#ffffff' });

    expect(pairs.map((pair) => pair.name)).toEqual([
      'onBrandBright on brandBright',
      'onBrandStrong on brandStrong',
      'brandStrong on card',
    ]);
    expect(pairs[0]?.ratio).toBeCloseTo(8.83, PRECISION);
    expect(pairs[1]?.ratio).toBeCloseTo(4.78, PRECISION);
    expect(pairs[2]?.ratio).toBeCloseTo(4.78, PRECISION);
  });

  it('with no grounds, lists only the two fills', () => {
    const roles = brandRoles(BRIGHT, STRONG);

    const pairs = brandRolePairs(roles, {});

    expect(pairs).toHaveLength(2);
  });
});
