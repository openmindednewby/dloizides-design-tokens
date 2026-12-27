import { DEFAULT_MOTION } from './motion';
import type { DesignTokens } from './types';

describe('DEFAULT_MOTION', () => {
  it('pins the four durations (ms, numbers)', () => {
    expect(DEFAULT_MOTION.durations).toEqual({
      instant: 0,
      fast: 140,
      base: 200,
      slow: 300,
    });
  });

  it('durations are ascending and non-negative', () => {
    const { instant, fast, base, slow } = DEFAULT_MOTION.durations;
    expect(instant).toBe(0);
    expect(instant).toBeLessThan(fast);
    expect(fast).toBeLessThan(base);
    expect(base).toBeLessThan(slow);
  });

  it('exposes the three named easings', () => {
    expect(Object.keys(DEFAULT_MOTION.easings).sort()).toEqual([
      'accelerate',
      'decelerate',
      'standard',
    ]);
  });

  it('pins the Material-like bezier control points', () => {
    expect(DEFAULT_MOTION.easings.standard.bezier).toEqual([0.2, 0, 0, 1]);
    expect(DEFAULT_MOTION.easings.decelerate.bezier).toEqual([0, 0, 0, 1]);
    expect(DEFAULT_MOTION.easings.accelerate.bezier).toEqual([0.3, 0, 1, 1]);
  });

  it('every easing carries a css string matching its bezier tuple', () => {
    for (const easing of Object.values(DEFAULT_MOTION.easings)) {
      expect(easing.css).toBe(`cubic-bezier(${easing.bezier.join(',')})`);
    }
  });

  it('bezier control points are 4-tuples within [0,1] on the x axis', () => {
    for (const easing of Object.values(DEFAULT_MOTION.easings)) {
      expect(easing.bezier).toHaveLength(4);
      const [x1, , x2] = easing.bezier;
      expect(x1).toBeGreaterThanOrEqual(0);
      expect(x1).toBeLessThanOrEqual(1);
      expect(x2).toBeGreaterThanOrEqual(0);
      expect(x2).toBeLessThanOrEqual(1);
    }
  });

  it('is assignable to the optional DesignTokens.motion field (back-compat)', () => {
    // A preset WITHOUT motion is still a valid DesignTokens (compile-time check).
    const withoutMotion: Pick<DesignTokens, 'motion'> = {};
    expect(withoutMotion.motion).toBeUndefined();

    const withMotion: Pick<DesignTokens, 'motion'> = { motion: DEFAULT_MOTION };
    expect(withMotion.motion).toBe(DEFAULT_MOTION);
  });
});
