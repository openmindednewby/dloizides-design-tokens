// slop-guard: allow — the banned violet ramp appears below only as test data asserted ABSENT.
import { contrastRatio } from '../contrast';
import { toCssVars } from '../emit/toCssVars';
import { toRnTheme } from '../emit/toRnTheme';
import { toUiTheme } from '../emit/toUiTheme';
import { DEFAULT_CSS_VAR_NAMES } from '../varNames';

import { NEXTGAME_TOKENS } from './nextgame';

const PRIMARY = '#ff8c1a';
const BANNED_VIOLET_RAMP = ['#6366f1', '#8b5cf6', '#a855f7', '#7c3aed'];
const AA_TEXT = 4.5;
const AA_UI = 3;

/** Optional token fields must be present to be measured; a missing one fails loudly. */
function must(value: string | undefined, name: string): string {
  if (value === undefined) throw new Error(`nextgame token ${name} is not set`);
  return value;
}

describe('nextgame preset', () => {
  const dark = NEXTGAME_TOKENS.dark;

  it('keeps the light-surface brand triad (OG images, email)', () => {
    expect(NEXTGAME_TOKENS.primary).toBe('#FF8C1A');
    expect(NEXTGAME_TOKENS.secondary).toBe('#0E7C86');
    expect(NEXTGAME_TOKENS.accent).toBe('#F5008B');
    expect(NEXTGAME_TOKENS.branding.presetId).toBe('nextgame');
  });

  it('pins the D1 Living Room dark grounds and text (spec §3)', () => {
    expect(dark).toMatchObject({
      background: '#0A0D12', surface: '#121720', surfaceElevated: '#1A212C', surfaceMuted: '#070A0E',
      divider: '#242C38', border: '#6B778A', text: '#F2F4F7', textSecondary: '#A9B3C1',
      textTertiary: '#8C97A7', brandFill: '#FFD37A', onBrandFill: '#1A1204', focusRing: '#FFFFFF',
      successText: '#7FD6A4', dangerText: '#FF9E8F', dangerFill: '#3A1D1A',
    });
  });

  it('pins the increased-contrast overrides', () => {
    expect(NEXTGAME_TOKENS.contrastMore).toEqual({
      dark: { textSecondary: '#D5DBE3', textTertiary: '#C0C8D3', border: '#9AA5B4', divider: '#3A4452' },
      focusRingWidth: 4,
    });
  });

  it('pins the springs (spec §6)', () => {
    expect(NEXTGAME_TOKENS.motion?.springs).toEqual({
      focus: { stiffness: 420, damping: 34 }, settle: { stiffness: 260, damping: 30 }, press: { stiffness: 500, damping: 28 },
    });
  });

  it('pins the D1 durations and easings mapped from spec §6 (not DEFAULT_MOTION)', () => {
    const easeOut = { css: 'cubic-bezier(0.2,0.8,0.2,1)', bezier: [0.2, 0.8, 0.2, 1] };
    const easeIn = { css: 'cubic-bezier(0.4,0,1,1)', bezier: [0.4, 0, 1, 1] };
    expect(NEXTGAME_TOKENS.motion?.durations).toEqual({ instant: 0, fast: 160, base: 240, slow: 320 });
    expect(NEXTGAME_TOKENS.motion?.easings).toEqual({ standard: easeOut, decelerate: easeOut, accelerate: easeIn });
  });

  const contrastMoreDark = NEXTGAME_TOKENS.contrastMore?.dark;

  it.each([
    ['text on canvas', dark.text, dark.background, AA_TEXT],
    ['secondary on raised', dark.textSecondary, dark.surfaceElevated, AA_TEXT],
    ['tertiary on surface', must(dark.textTertiary, 'dark.textTertiary'), dark.surface, AA_TEXT],
    ['onBrandFill on brandFill', must(dark.onBrandFill, 'dark.onBrandFill'), must(dark.brandFill, 'dark.brandFill'), AA_TEXT],
    ['danger on dangerFill', must(dark.dangerText, 'dark.dangerText'), must(dark.dangerFill, 'dark.dangerFill'), AA_TEXT],
    ['success on surface', must(dark.successText, 'dark.successText'), dark.surface, AA_TEXT],
    ['border on surface (UI)', dark.border, dark.surface, AA_UI],
    ['contrastMore border on raised (UI)', must(contrastMoreDark?.border, 'contrastMore.dark.border'), dark.surfaceElevated, AA_UI],
  ])('%s clears its WCAG floor', (_name, fg, bg, floor) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(floor);
  });

  it('carries no colour from the banned violet/indigo ramp', () => {
    const serialised = JSON.stringify(NEXTGAME_TOKENS).toLowerCase();
    for (const banned of BANNED_VIOLET_RAMP) expect(serialised).not.toContain(banned);
  });

  it('reaches every consumer through all three emitters', () => {
    expect(toCssVars(NEXTGAME_TOKENS, DEFAULT_CSS_VAR_NAMES).toLowerCase()).toContain(PRIMARY);
    expect(JSON.stringify(toRnTheme(NEXTGAME_TOKENS)).toLowerCase()).toContain(PRIMARY);
    expect(JSON.stringify(toUiTheme(NEXTGAME_TOKENS)).toLowerCase()).toContain(PRIMARY);
  });
});
