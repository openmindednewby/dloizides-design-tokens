import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';
import type { DesignTokens } from '../types';
import { HARBOR_TOKENS } from '../presets/harbor';
import { EREVNA_TOKENS } from '../presets/erevna';

import { toTailwindPreset } from './toTailwindPreset';

describe('toTailwindPreset', () => {
  it('always emits colours, including a nested dark scale', () => {
    const { extend } = toTailwindPreset(EREVNA_TOKENS).theme;
    expect(extend.colors.primary).toBe('#005f73');
    expect(extend.colors['surface-elevated']).toBe('#ffffff');
    expect(extend.colors.dark.background).toBe('#001219');
  });

  it('always emits a DERIVED on-brand ink, never omits it', () => {
    // Previously `on-brand` was emitted only when a preset declared `onBrand`,
    // so a consumer's `text-on-brand` utility silently resolved to its own
    // fallback. erevna declares none — the value here is derived from `primary`.
    const { extend } = toTailwindPreset(EREVNA_TOKENS).theme;
    expect(extend.colors['on-brand']).toBe('#ffffff');
    expect(contrastRatio(extend.colors['on-brand'], extend.colors.primary)).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT_RATIO,
    );
  });

  it('derives DARK ink for a pale brand instead of defaulting to white', () => {
    // The live defect: primary #38bdf8 with no declared onBrand.
    const tokens: DesignTokens = { ...EREVNA_TOKENS, primary: '#38bdf8' };
    const { extend } = toTailwindPreset(tokens).theme;
    expect(extend.colors['on-brand']).toBe('#03121f');
    expect(contrastRatio(extend.colors['on-brand'], '#38bdf8')).toBeGreaterThanOrEqual(
      AA_NORMAL_TEXT_RATIO,
    );
  });

  it('omits borderRadius/boxShadow/fontFamily when the preset has none', () => {
    const { extend } = toTailwindPreset(EREVNA_TOKENS).theme;
    expect(extend.borderRadius).toBeUndefined();
    expect(extend.boxShadow).toBeUndefined();
    expect(extend.fontFamily).toBeUndefined();
  });

  it('emits radii, shadows and fonts (sans + mono) when the preset defines them', () => {
    const { extend } = toTailwindPreset(HARBOR_TOKENS).theme;
    expect(extend.borderRadius).toEqual({
      xs: '7px',
      sm: '9px',
      DEFAULT: '12px',
      lg: '16px',
      pill: '999px',
    });
    expect(extend.boxShadow?.DEFAULT).toBe(
      '0 6px 20px -8px rgba(13, 21, 38, .14), 0 1px 2px rgba(13, 21, 38, .05)',
    );
    expect(extend.fontFamily?.sans).toEqual([
      '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    ]);
    expect(extend.fontFamily?.mono).toEqual([
      '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    ]);
  });

  it('omits fontFamily.mono when typography has no monoFamily', () => {
    const tokens: DesignTokens = {
      ...EREVNA_TOKENS,
      typography: { fontFamily: 'Inter, sans-serif', headingScale: 1 },
    };
    const { extend } = toTailwindPreset(tokens).theme;
    expect(extend.fontFamily?.sans).toEqual(['Inter, sans-serif']);
    expect(extend.fontFamily?.mono).toBeUndefined();
  });

  it('emits every optional colour slot the preset declares, light and dark', () => {
    const tokens: DesignTokens = {
      ...EREVNA_TOKENS,
      semantic: {
        ...EREVNA_TOKENS.semantic,
        successBg: '#e3f6ee',
        warningBg: '#fff4d6',
        errorBg: '#fde8e8',
        infoBg: '#e6f0ff',
      },
      light: { ...EREVNA_TOKENS.light, surfaceMuted: '#f1f3f5' },
      dark: { ...EREVNA_TOKENS.dark, surfaceMuted: '#0b1a20' },
    };
    const { colors } = toTailwindPreset(tokens).theme.extend;
    expect(colors['success-bg']).toBe('#e3f6ee');
    expect(colors['warning-bg']).toBe('#fff4d6');
    expect(colors['error-bg']).toBe('#fde8e8');
    expect(colors['info-bg']).toBe('#e6f0ff');
    expect(colors['surface-muted']).toBe('#f1f3f5');
    expect(colors.dark['surface-muted']).toBe('#0b1a20');
  });

  it('omits every optional colour slot when the preset declares none', () => {
    const { colors } = toTailwindPreset(EREVNA_TOKENS).theme.extend;
    expect(colors['success-bg']).toBeUndefined();
    expect(colors['surface-muted']).toBeUndefined();
    expect(colors.dark['surface-muted']).toBeUndefined();
  });
});
