import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';
import { HARBOR_CSS_VAR_NAMES, DEFAULT_CSS_VAR_NAMES } from '../varNames';

import { HARBOR_TOKENS } from './harbor';
import { DIGITALKIN_TOKENS } from './digitalkin';
import { EREVNA_TOKENS } from './erevna';
import { FLIER_TOKENS } from './flier';
import { PRESETS } from './index';
import { INTERVIEWPREP_TOKENS } from './interviewprep';
import { JINX_TOKENS } from './jinx';
import { KATALOGOS_TOKENS } from './katalogos';
import { BRONZE_TOKENS } from './bronze';
import { NEXTGAME_TOKENS } from './nextgame';
import { SELIDA_TOKENS } from './selida';

describe('presets — zero-change guarantees', () => {
  it('Erevna and Katalogos are currently identical', () => {
    expect(EREVNA_TOKENS).toEqual(KATALOGOS_TOKENS);
  });

  it('the Harbor preset carries the ui.css verdict palette verbatim', () => {
    expect(HARBOR_TOKENS.extensions?.verdict).toEqual({
      ok: '#0c9d6c',
      okSoft: '#e4f6ef',
      okInk: '#0a7a55',
      warn: '#b9690a',
      warnSoft: '#fcf1e3',
      warnInk: '#985608',
      bad: '#d4302b',
      badSoft: '#fcebea',
      badSoft2: '#fdecec',
      badInk: '#b21f1f',
    });
  });

  it('the Harbor preset carries the MODC-1 active-section colour as brand.selected', () => {
    expect(HARBOR_TOKENS.extensions?.brand?.selected).toBe('#0e5a7e');
  });

  it('exposes every preset in the PRESETS map', () => {
    expect(PRESETS).toEqual({
      harbor: HARBOR_TOKENS,
      erevna: EREVNA_TOKENS,
      katalogos: KATALOGOS_TOKENS,
      digitalkin: DIGITALKIN_TOKENS,
      nextgame: NEXTGAME_TOKENS,
      interviewprep: INTERVIEWPREP_TOKENS,
      flier: FLIER_TOKENS,
      selida: SELIDA_TOKENS,
      jinx: JINX_TOKENS,
      bronze: BRONZE_TOKENS,
    });
  });
});

describe('presets — dark error text', () => {
  it.each(Object.entries(PRESETS))('%s has a dark.dangerText that reaches AA on every dark surface', (_name, tokens) => {
    const { background, surface, surfaceElevated, dangerText } = tokens.dark;

    const worst = Math.min(...[background, surface, surfaceElevated].map((ground) => contrastRatio(dangerText ?? '', ground)));

    expect(worst).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});

describe('presets — Selida dark sign-in', () => {
  it('the dark field well and error fill carry the D-REDESIGN-4 values', () => {
    const { surfaceMuted, dangerFill } = SELIDA_TOKENS.dark;

    const picked = { surfaceMuted, dangerFill };

    expect(picked).toEqual({ surfaceMuted: '#151b1a', dangerFill: '#2a120e' });
  });

  it('the dark error text reaches AA on the dark error fill', () => {
    const { dangerText, dangerFill } = SELIDA_TOKENS.dark;

    const ratio = contrastRatio(dangerText ?? '', dangerFill ?? '');

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('the dark text and placeholder reach AA on the dark field well', () => {
    const { text, textTertiary, surfaceMuted } = SELIDA_TOKENS.dark;

    const worst = Math.min(contrastRatio(text, surfaceMuted ?? ''), contrastRatio(textTertiary ?? '', surfaceMuted ?? ''));

    expect(worst).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});

describe('varNames — the naming contract', () => {
  it('the default map names the brand primary and a dark-mode block', () => {
    expect(DEFAULT_CSS_VAR_NAMES.primary).toBe('--primary');
    expect(DEFAULT_CSS_VAR_NAMES.darkBackground).toBe('--background');
  });

  it('the Harbor map renames primary to --brand and omits the dark-mode block', () => {
    expect(HARBOR_CSS_VAR_NAMES.primary).toBe('--brand');
    expect(HARBOR_CSS_VAR_NAMES.darkBackground).toBeUndefined();
    expect(HARBOR_CSS_VAR_NAMES.secondary).toBeUndefined();
  });
});
