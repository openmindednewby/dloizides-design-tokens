import { contrastRatio } from './contrast';

import { readableScaleInk } from './readableScaleInk';

const LIGHT_GROUND = '#ffffff';
const DARK_GROUND = '#1c1f26';
const scale = { '300': '#a4acd0', '500': '#4f5b93', '700': '#2f375a' };
const LIGHT_STEPS = ['500', '700'];
const DARK_STEPS = ['300', '500'];

describe('readableScaleInk', () => {
  it('keeps the first light step on a light ground when it clears 4.5:1', () => {
    expect(readableScaleInk(scale, LIGHT_GROUND, LIGHT_STEPS, DARK_STEPS)).toBe('#4f5b93');
  });

  it('takes the first dark step on a dark ground', () => {
    const ink = readableScaleInk(scale, DARK_GROUND, LIGHT_STEPS, DARK_STEPS);
    expect(ink).toBe('#a4acd0');
    expect(contrastRatio(ink, DARK_GROUND)).toBeGreaterThanOrEqual(4.5);
  });

  it('skips a step that fails 4.5:1 for the next one that passes', () => {
    expect(readableScaleInk(scale, DARK_GROUND, LIGHT_STEPS, ['500', '300'])).toBe('#a4acd0');
  });

  it('returns the highest-contrast step when none clears 4.5:1', () => {
    expect(readableScaleInk({ '500': '#4f5b93', '700': '#2f375a' }, DARK_GROUND, LIGHT_STEPS, ['700', '500'])).toBe(
      '#4f5b93',
    );
  });

  it('falls back to the first defined light step when the ground is not hex', () => {
    expect(readableScaleInk(scale, 'rgb(28,31,38)', ['900', '500'], DARK_STEPS)).toBe('#4f5b93');
  });

  it('keeps the earlier step when it has the higher contrast and none clears 4.5:1', () => {
    expect(readableScaleInk({ '500': '#4f5b93', '700': '#2f375a' }, DARK_GROUND, LIGHT_STEPS, ['500', '700'])).toBe(
      '#4f5b93',
    );
  });

  it('falls back to the first light step when no dark step is defined', () => {
    expect(readableScaleInk(scale, DARK_GROUND, LIGHT_STEPS, ['900'])).toBe('#4f5b93');
  });

  it('skips a step that is not a hex colour', () => {
    expect(readableScaleInk({ '300': 'var(--ink)', '500': '#4f5b93' }, DARK_GROUND, LIGHT_STEPS, ['300', '500'])).toBe(
      '#4f5b93',
    );
  });

  it('falls back to step 500 when no light step is defined and the ground is not hex', () => {
    expect(readableScaleInk(scale, 'rgb(28,31,38)', ['900'], DARK_STEPS)).toBe('#4f5b93');
  });

  it('returns an empty ink when neither a light step nor step 500 is defined', () => {
    expect(readableScaleInk({ '300': '#a4acd0' }, 'rgb(28,31,38)', ['900'], DARK_STEPS)).toBe('');
  });
});
