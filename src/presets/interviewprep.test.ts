import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';
import { toCssVars } from '../emit/toCssVars';
import type { ModeColors } from '../types';
import { INTERVIEWPREP_CSS_VAR_NAMES } from '../varNames';

import { INTERVIEWPREP_TOKENS } from './interviewprep';

const LIGHT_SELECTOR = ":root[data-theme='light']";

/** Split emitted CSS into `{ selector: { --name: value } }`. */
function parseBlocks(css: string): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  for (const match of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const decls: Record<string, string> = {};
    for (const line of match[2].split('\n')) {
      const decl = /^\s*(--[\w-]+): (.+);$/.exec(line);
      if (decl !== null) decls[decl[1]] = decl[2];
    }
    result[match[1].trim()] = decls;
  }
  return result;
}

const blocks = parseBlocks(
  toCssVars(INTERVIEWPREP_TOKENS, INTERVIEWPREP_CSS_VAR_NAMES, { lightSelector: LIGHT_SELECTOR }),
);

describe('interviewprep preset — zero visual change against theme.css', () => {
  it('emits exactly two blocks: dark :root and the light data-theme block', () => {
    expect(Object.keys(blocks)).toEqual([':root', LIGHT_SELECTOR]);
  });

  it('reproduces the theme.css dark :root values', () => {
    expect(blocks[':root']).toEqual({
      '--radius-sm': '0.375rem',
      '--radius-md': '0.75rem',
      '--radius-lg': '1rem',
      '--radius-full': '9999px',
      '--font-sans': INTERVIEWPREP_TOKENS.typography?.fontFamily,
      '--font-mono': INTERVIEWPREP_TOKENS.typography?.monoFamily,
      '--bg': '#0b121a',
      '--panel': '#121a24',
      '--card': '#162030',
      '--surface-muted': 'rgba(148, 163, 184, 0.08)',
      '--text': '#f1f5f9',
      '--text-muted': '#a1b0c4',
      '--text-secondary': '#a1b0c4',
      '--border': 'rgba(148, 163, 184, 0.2)',
      '--border-soft': 'rgba(148, 163, 184, 0.15)',
      '--focus-ring': 'rgba(255, 138, 91, 0.6)',
      '--primary': '#ff8a5b',
      '--primary-on': '#0f172a',
      '--status-success-text': '#4ade80',
      '--status-error-text': '#f87171',
      '--status-error': '#ef4444',
    });
  });

  it("reproduces the theme.css [data-theme='light'] values", () => {
    expect(blocks[LIGHT_SELECTOR]).toEqual({
      '--bg': '#f7f1ea',
      '--panel': '#ffffff',
      '--card': '#fef7f0',
      '--surface-muted': 'rgba(15, 23, 42, 0.04)',
      '--text': '#1a2332',
      '--text-muted': '#4b5c6e',
      '--text-secondary': '#5a6b7d',
      '--border': 'rgba(15, 23, 42, 0.15)',
      '--border-soft': 'rgba(15, 23, 42, 0.1)',
      '--focus-ring': 'rgba(192, 81, 45, 0.5)',
      '--primary': '#c0512d',
      '--primary-on': '#ffffff',
      '--status-success-text': '#166534',
      '--status-error-text': '#b91c1c',
      '--status-error': '#dc2626',
    });
  });
});

/**
 * The pairs theme.css actually renders, per mode. The shared contrast guard reads
 * only the top-level (light-tuned) semantic.error; these are the site's real inks.
 */
describe('interviewprep preset — per-mode text pairs clear AA', () => {
  const modes: Array<[string, ModeColors]> = [
    ['light', INTERVIEWPREP_TOKENS.light],
    ['dark', INTERVIEWPREP_TOKENS.dark],
  ];

  it.each(modes)('%s: tertiary, success and danger text on every surface', (mode, colors) => {
    const surfaces = [colors.background, colors.surface, colors.surfaceElevated];
    const inks = [colors.textTertiary, colors.successText, colors.dangerText];
    for (const ink of inks) {
      for (const surface of surfaces) {
        const ratio = contrastRatio(String(ink), surface);
        expect(`${mode} ${String(ink)} on ${surface}: ${ratio >= AA_NORMAL_TEXT_RATIO ? 'PASS' : ratio.toFixed(2)}`)
          .toBe(`${mode} ${String(ink)} on ${surface}: PASS`);
      }
    }
  });

  it.each(modes)('%s: onBrandFill on brandFill', (_mode, colors) => {
    expect(contrastRatio(String(colors.onBrandFill), String(colors.brandFill))).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT_RATIO,
    );
  });
});
