import type { DesignTokens } from '../types';

/**
 * Erevna (surveys/forms — realm `questioner`) tokens.
 *
 * Seeded byte-for-byte from `erevna-web/src/theme/presets/default.ts`
 * (`DEFAULT_THEME_CONFIG`) and `erevna-web/src/theme/utils/palette.ts`
 * (`basePalette`). No `typography`/`radii`/`shadows` — the RN theme has no
 * centralized tokens for those today, so they are omitted (nothing to emit →
 * zero visual change).
 *
 * ONE deliberate divergence from that seed (UX-11): `light.textSecondary` is
 * `#717171`, not the app's `#777777`. `#777777` measures 4.48:1 on `#ffffff` and
 * 4.18:1 on the `#f7f7f7` card surface — both under the WCAG AA 4.5:1 floor for
 * normal text, and form-field labels render in this colour. `#717171` measures
 * 4.88:1 and 4.56:1 against those same two surfaces. Do not "restore" it to
 * match the app; `presets.contrast.test.ts` will fail if you do. The app's own
 * local preset still carries `#777777` and needs the same fix separately.
 */
export const EREVNA_TOKENS: DesignTokens = {
  primary: '#005f73',
  secondary: '#94d2bd',
  accent: '#008d5c',

  semantic: {
    success: '#0a9396',
    warning: '#ee9b00',
    error: '#ae2012',
    info: '#005f73',
  },

  light: {
    background: '#ffffff',
    surface: '#f7f7f7',
    surfaceElevated: '#ffffff',
    text: '#001219',
    textSecondary: '#717171',
    border: '#e6e6e6',
    divider: '#e6e6e6',
  },

  dark: {
    background: '#001219',
    surface: '#052f33',
    surfaceElevated: '#073b40',
    text: '#e9d8a6',
    textSecondary: '#a8a090',
    border: '#053f40',
    divider: '#053f40',
    dangerText: '#f4978e',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'default',
  },
};
