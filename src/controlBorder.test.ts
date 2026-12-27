import { AA_NON_TEXT_RATIO, contrastRatio } from './contrast';
import { controlBorderOf } from './controlBorder';
import { HARBOR_TOKENS, BRONZE_APP_TOKENS } from './presets';

const PRIMARY = { '100': '#111111', '500': '#111111', '700': '#111111' };

describe('controlBorderOf', () => {
  it('with a controlBorder palette slot, returns its main step', () => {
    const theme = { colors: { border: '#7d8799' }, palette: { primary: PRIMARY, controlBorder: { '100': '#e1e5ec', '500': '#e1e5ec', '700': '#e1e5ec' } } };

    const border = controlBorderOf(theme);

    expect(border).toBe('#e1e5ec');
  });

  it('without a controlBorder palette slot, falls back to the theme border', () => {
    const theme = { colors: { border: '#7d8799' }, palette: { primary: PRIMARY } };

    const border = controlBorderOf(theme);

    expect(border).toBe('#7d8799');
  });

  it('with only a form control border among the mode colours, keeps the plain border', () => {
    const theme = { colors: { border: '#dde3eb', controlBorder: '#8492a6' }, palette: { primary: PRIMARY } };

    const border = controlBorderOf(theme);

    expect(border).toBe('#dde3eb');
  });

  it.each(['light', 'dark'] as const)('with the Harbor preset in %s mode and no palette slot, draws the same border as before', (mode) => {
    const colors = HARBOR_TOKENS[mode];

    const border = controlBorderOf({ colors, palette: { primary: PRIMARY } });

    expect(border).toBe(colors.border);
  });

  it('with a quiet control border and no palette slot, returns it before the plain border', () => {
    const theme = { colors: { border: '#dde3eb', quietControlBorder: '#8492a6' }, palette: { primary: PRIMARY } };

    const border = controlBorderOf(theme);

    expect(border).toBe('#8492a6');
  });

  it('with both a palette slot and a quiet control border, keeps the palette slot', () => {
    const theme = { colors: { border: '#dddddd', quietControlBorder: '#8492a6' }, palette: { primary: PRIMARY, controlBorder: { '500': '#e1e5ec' } } };

    const border = controlBorderOf(theme);

    expect(border).toBe('#e1e5ec');
  });

  it('with the app preset on a white card, reaches the 3:1 non-text floor', () => {
    const { light } = BRONZE_APP_TOKENS;

    const ratio = contrastRatio(controlBorderOf({ colors: light, palette: { primary: PRIMARY } }), light.surface);

    expect(ratio).toBeGreaterThanOrEqual(AA_NON_TEXT_RATIO);
  });
});
