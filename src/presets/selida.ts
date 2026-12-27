import type { DesignTokens } from '../types';

/** Selida tokens from the approved visual-language doc (SELIDA-REDESIGN-1 D-REDESIGN-1 "Login layout"). */
export const SELIDA_TOKENS: DesignTokens = {
  primary: '#12574b',
  onBrand: '#ffffff',
  secondary: '#4e5658',
  accent: '#c08f86',

  semantic: {
    success: '#12574b',
    warning: '#8a5a00',
    error: '#d73c28',
    info: '#12574b',
  },

  light: {
    background: '#ffffff',
    surface: '#ffffff',
    surfaceElevated: '#ffffff',
    surfaceMuted: '#c6ccc5',
    text: '#101314',
    textSecondary: '#4e5658',
    border: '#4e5658',
    divider: '#d8e0dc',
    focusRing: '#12574b',
    dangerText: '#9c2b1d',
    dangerFill: '#f8ecea',
  },

  dark: {
    background: '#000000',
    surface: '#000000',
    surfaceElevated: '#000000',
    surfaceMuted: '#151b1a',
    text: '#eef2f0',
    textSecondary: '#a9b3b0',
    textTertiary: '#8a9491',
    border: '#7d8885',
    divider: '#252c2b',
    focusRing: '#7fc4b3',
    brandFill: '#7fc4b3',
    onBrandFill: '#101314',
    dangerText: '#f4b3a7',
    dangerFill: '#2a120e',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'selida',
  },
};
