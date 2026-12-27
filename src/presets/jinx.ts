import type { DesignTokens } from '../types';

/** Jinx Bead Patterns tokens: palette B "ColorChecker" round 3; `surfaceMuted` is the chart plate (BEAD-1 "Bead pattern app"). */
export const JINX_TOKENS: DesignTokens = {
  primary: '#343434',
  onBrand: '#F3F3F3',
  secondary: '#555555',
  accent: '#555555',

  semantic: {
    success: '#2f7a4f',
    warning: '#9a5b00',
    error: '#b3261e',
    info: '#343434',
  },

  light: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceMuted: '#C8C8C8',
    text: '#343434',
    textSecondary: '#555555',
    border: '#7A7A7A',
    divider: '#C8C8C8',
    focusRing: '#343434',
  },

  dark: {
    background: '#343434',
    surface: '#343434',
    surfaceElevated: '#343434',
    surfaceMuted: '#5A5A5A',
    text: '#F3F3F3',
    textSecondary: '#C8C8C8',
    border: '#A0A0A0',
    divider: '#7A7A7A',
    focusRing: '#F3F3F3',
    brandFill: '#F3F3F3',
    onBrandFill: '#343434',
    dangerText: '#f4978e',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'jinx',
  },
};
