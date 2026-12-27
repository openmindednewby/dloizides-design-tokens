import { CHART_INK_STEPS, chartBarInk } from './chartInk';

const TRACK = '#eef1f6';
const scale = { '300': '#9bd4f5', '500': '#1d8fd1', '700': '#0b3b5c', '900': '#02080d' };

describe('chartBarInk', () => {
  it('with a brand step that clears 3:1 on the track, returns that step and not the near-black one', () => {
    const ink = chartBarInk(scale, TRACK);

    expect(ink).toBe('#1d8fd1');
  });

  it('with a pale step and a near-black deepest step, never returns the near-black one', () => {
    const ink = chartBarInk({ '300': '#9bd4f5', '900': '#02080d' }, TRACK);

    expect(ink).toBe('#9bd4f5');
  });

  it('with a pale main step that fails 3:1, takes the next ordered step that passes', () => {
    const ink = chartBarInk({ '500': '#9bd4f5', '600': '#2a7fb3' }, TRACK);

    expect(ink).toBe('#2a7fb3');
  });

  it('with no step defined, returns an empty string', () => {
    const ink = chartBarInk({}, TRACK);

    expect(ink).toBe('');
  });

  it('orders the steps from the brand main outward, never starting at the deepest', () => {
    const first = CHART_INK_STEPS[0];

    expect(first).toBe('500');
  });

  it('with a track that is not a hex colour, returns the first defined step', () => {
    const ink = chartBarInk(scale, 'transparent');

    expect(ink).toBe('#1d8fd1');
  });

  it('with a track that is not a hex colour and no step defined, returns an empty string', () => {
    const ink = chartBarInk({}, 'transparent');

    expect(ink).toBe('');
  });

  it('with no step clearing 3:1, returns the defined step with the highest contrast', () => {
    const ink = chartBarInk({ '500': '#e0e8f0', '600': '#c9d4e0', '700': '#d5dee8' }, TRACK);

    expect(ink).toBe('#c9d4e0');
  });
});
