import { HARBOR_TOKENS } from '../presets/harbor';
import { EREVNA_TOKENS } from '../presets/erevna';
import { HARBOR_CSS_VAR_NAMES, DEFAULT_CSS_VAR_NAMES } from '../varNames';

import { toCssVars } from './toCssVars';

describe('toCssVars — Harbor preset with the Harbor name map', () => {
  const css = toCssVars(HARBOR_TOKENS, HARBOR_CSS_VAR_NAMES);

  it('opens a single :root block', () => {
    expect(css.startsWith(':root {')).toBe(true);
  });

  it('emits no dark-mode block (Harbor has no light/dark toggle)', () => {
    expect(css).not.toContain('data-theme');
    expect(css.match(/:root/g)).toHaveLength(1);
  });

  it.each([
    ['--brand: #38bdf8;'],
    ['--bg: #f4f6fa;'],
    ['--surface: #ffffff;'],
    ['--surface-2: #f8fafc;'],
    ['--line: #7d8799;'],
    ['--line-strong: #d7dce6;'],
    ['--ink: #0d1526;'],
    ['--ink-2: #46506220;'],
    ['--ink-soft: #4a5567;'],
    ['--ink-faint: #75839a;'],
    ['--shell: #0b1220;'],
    ['--shell-2: #111a2c;'],
    ['--shell-line: rgba(255, 255, 255, .09);'],
    ['--on-shell: #e8edf6;'],
    ['--on-shell-dim: #95a3bb;'],
    ['--brand-press: #0ea5e9;'],
    ['--brand-soft: #e0f2fe;'],
    ['--brand-ring: rgba(56, 189, 248, .16);'],
    ['--sel: #0e5a7e;'],
    ['--ok: #0c9d6c;'],
    ['--ok-soft: #e4f6ef;'],
    ['--ok-ink: #0a7a55;'],
    ['--warn: #b9690a;'],
    ['--warn-soft: #fcf1e3;'],
    ['--warn-ink: #985608;'],
    ['--bad: #d4302b;'],
    ['--bad-soft: #fcebea;'],
    ['--bad-soft2: #fdecec;'],
    ['--bad-ink: #b21f1f;'],
    ['--r-xs: 7px;'],
    ['--r-sm: 9px;'],
    ['--r: 12px;'],
    ['--r-lg: 16px;'],
    ['--r-pill: 999px;'],
    ['--sh-1: 0 1px 2px rgba(13, 21, 38, .06);'],
    ['--sh-2: 0 6px 20px -8px rgba(13, 21, 38, .14), 0 1px 2px rgba(13, 21, 38, .05);'],
    ['--sh-pop: 0 24px 60px -16px rgba(13, 21, 38, .32);'],
    ['--font: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;'],
    ['--mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;'],
  ])('reproduces the ui.css declaration %s', (declaration) => {
    expect(css).toContain(declaration);
  });

  it('skips core fields that Harbor has no variable for', () => {
    expect(css).not.toContain('--secondary');
    expect(css).not.toContain('--accent');
    expect(css).not.toContain('--info');
    expect(css).not.toContain('--divider');
  });
});

describe('toCssVars — RN preset with the default name map', () => {
  const css = toCssVars(EREVNA_TOKENS, DEFAULT_CSS_VAR_NAMES);

  it('emits a light :root block and a default dark-mode block', () => {
    expect(css).toContain(':root {');
    expect(css).toContain(':root[data-theme="dark"] {');
    expect(css).toContain('--primary: #005f73;');
    expect(css).toContain('--background: #ffffff;');
    // dark override
    expect(css).toContain('--background: #001219;');
  });

  it('omits radius/shadow/font lines the RN preset does not define', () => {
    expect(css).not.toContain('--radius');
    expect(css).not.toContain('--shadow');
    expect(css).not.toContain('--font');
  });

  it('honours a custom dark selector', () => {
    const custom = toCssVars(EREVNA_TOKENS, DEFAULT_CSS_VAR_NAMES, { darkSelector: '.dark' });
    expect(custom).toContain('.dark {');
    expect(custom).not.toContain('data-theme');
  });
});

describe('toCssVars — the on-brand ink is always declared', () => {
  it('declares a derived --on-brand for a preset that sets none', () => {
    // EREVNA declares no `onBrand`; the variable must still be emitted, because
    // a MISSING custom property sends the stylesheet to its own hardcoded
    // fallback — which is how white-on-pale-brand reached production.
    const css = toCssVars(EREVNA_TOKENS, DEFAULT_CSS_VAR_NAMES);
    expect(css).toContain('--on-brand: #ffffff;');
  });

  it('declares DARK ink for a pale brand rather than white', () => {
    const css = toCssVars({ ...EREVNA_TOKENS, primary: '#38bdf8' }, DEFAULT_CSS_VAR_NAMES);
    expect(css).toContain('--on-brand: #03121f;');
    expect(css).not.toContain('--on-brand: #ffffff;');
  });
});

describe('toCssVars — dark-first output (lightSelector)', () => {
  const names = { lightBackground: '--bg', darkBackground: '--bg', radiusMd: '--r' };
  const tokens = {
    ...EREVNA_TOKENS,
    radii: { xs: '1px', sm: '2px', md: '3px', lg: '4px', pill: '9px' },
  };

  it('puts dark colours and shared tokens in :root and light colours in the light selector', () => {
    const css = toCssVars(tokens, names, { lightSelector: "[data-theme='light']" });
    expect(css).toBe(
      `:root {\n  --r: 3px;\n  --bg: ${tokens.dark.background};\n}\n\n` +
        `[data-theme='light'] {\n  --bg: ${tokens.light.background};\n}`,
    );
  });

  it('ignores darkSelector when lightSelector is set', () => {
    const css = toCssVars(tokens, names, { lightSelector: '.l', darkSelector: '.d' });
    expect(css).not.toContain('.d');
  });

  it('emits the optional per-mode fields only when the map names them', () => {
    const withFill = { ...tokens, dark: { ...tokens.dark, brandFill: '#123456' } };
    expect(toCssVars(withFill, { darkBrandFill: '--fill' })).toContain('--fill: #123456;');
    expect(toCssVars(withFill, { lightBrandFill: '--fill' })).not.toContain('--fill');
  });

  it('emits only :root when the map names no light-mode colour', () => {
    const css = toCssVars(tokens, { darkBackground: '--bg' }, { lightSelector: '.l' });
    expect(css).toBe(`:root {
  --bg: ${tokens.dark.background};
}`);
  });
});
