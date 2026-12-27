import { AA_NON_TEXT_RATIO, contrastRatio } from '../contrast';

import { HARBOR_TOKENS } from './harbor';

const statusChart = HARBOR_TOKENS.extensions?.statusChart;

describe('Harbor status chart colours', () => {
  it('with palette B W1, carries navy pass, terracotta review, deep red fail and grey other', () => {
    const colors = statusChart;

    expect(colors).toEqual({ caution: '#c0512d', negative: '#9c2b1d', neutral: '#7d8799', positive: '#334766' });
  });

  it.each(['positive', 'caution', 'negative', 'neutral'] as const)('%s reaches 3:1 on the card surface', (role) => {
    const ink = String(statusChart?.[role]);

    const ratio = contrastRatio(ink, HARBOR_TOKENS.light.surface);

    expect(ratio).toBeGreaterThanOrEqual(AA_NON_TEXT_RATIO);
  });

  it('with the chart colours added, leaves the semantic warning and error colours unchanged', () => {
    const { semantic } = HARBOR_TOKENS;

    expect([semantic.warning, semantic.error]).toEqual(['#b9690a', '#d4302b']);
  });
});
