import { AA_NORMAL_TEXT_RATIO, AA_NON_TEXT_RATIO, contrastRatio } from './contrast';
import { MODULE_COLORS, MODULE_SURFACE_COLORS } from './moduleColors';
import type { ModuleColor } from './types';

const WHITE = '#FFFFFF';
const RATIO_PRECISION = 2;

interface ModuleCase {
  name: string;
  colors: ModuleColor;
  base: string;
  baseRatio: number;
  onWhite: string;
  onWhiteRatio: number;
}

const MODULES: ModuleCase[] = [
  {
    name: 'payments',
    colors: MODULE_COLORS.payments,
    base: '#3fe0d0',
    baseRatio: 1.64,
    onWhite: '#158176',
    onWhiteRatio: 4.74,
  },
  {
    name: 'accounting',
    colors: MODULE_COLORS.accounting,
    base: '#f0489a',
    baseRatio: 3.44,
    onWhite: '#de1276',
    onWhiteRatio: 4.71,
  },
  {
    name: 'crm',
    colors: MODULE_COLORS.crm,
    base: '#8a7bf5',
    baseRatio: 3.37,
    onWhite: '#6d5af3',
    onWhiteRatio: 4.77,
  },
];

describe('Module module colours', () => {
  it.each(MODULES)('$name base is the decided EDA hex $base', (item: ModuleCase) => {
    expect(item.colors.base).toBe(item.base);
  });

  it.each(MODULES)(
    '$name base is a light fill that FAILS AA as text on white ($baseRatio:1)',
    (item: ModuleCase) => {
      const measured = contrastRatio(item.colors.base, WHITE);
      expect(measured).toBeCloseTo(item.baseRatio, RATIO_PRECISION);
      expect(measured).toBeLessThan(AA_NORMAL_TEXT_RATIO);
    },
  );

  it.each(MODULES)('$name onWhite is $onWhite', (item: ModuleCase) => {
    expect(item.colors.onWhite).toBe(item.onWhite);
  });

  it.each(MODULES)(
    '$name onWhite clears WCAG AA on white at $onWhiteRatio:1',
    (item: ModuleCase) => {
      const measured = contrastRatio(item.colors.onWhite, WHITE);
      expect(measured).toBeCloseTo(item.onWhiteRatio, RATIO_PRECISION);
      expect(measured).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
    },
  );
});

describe('Module surface colours', () => {
  it('surface is the official navy dark-band hex', () => {
    expect(MODULE_SURFACE_COLORS.surface).toBe('#0C2240');
  });

  it('deepest is the official darkest-band hex', () => {
    expect(MODULE_SURFACE_COLORS.deepest).toBe('#071526');
  });

  it('Payments teal reads as an accent ON navy — clears AA text on both dark grounds', () => {
    expect(contrastRatio(MODULE_COLORS.payments.base, MODULE_SURFACE_COLORS.surface)).toBeCloseTo(
      9.7,
      RATIO_PRECISION,
    );
    expect(contrastRatio(MODULE_COLORS.payments.base, MODULE_SURFACE_COLORS.deepest)).toBeCloseTo(
      11.17,
      RATIO_PRECISION,
    );
    expect(
      contrastRatio(MODULE_COLORS.payments.base, MODULE_SURFACE_COLORS.surface),
    ).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('the two navy grounds are distinct surfaces, not the same value', () => {
    const step = contrastRatio(MODULE_SURFACE_COLORS.surface, MODULE_SURFACE_COLORS.deepest);
    expect(step).toBeGreaterThan(1);
    expect(MODULE_SURFACE_COLORS.surface).not.toBe(MODULE_SURFACE_COLORS.deepest);
  });

  it('navy surface carries white body content well above the non-text floor', () => {
    expect(contrastRatio(WHITE, MODULE_SURFACE_COLORS.surface)).toBeGreaterThanOrEqual(
      AA_NON_TEXT_RATIO,
    );
  });
});
