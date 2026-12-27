import type { DesignTokens } from '../types';

/** Flier Studio tokens: D7 "P-A Ink" light palette and the Night dark palette (FLIER-1 "Flier Studio"). */
export const FLIER_TOKENS: DesignTokens = {
  primary: '#4a423c',
  onBrand: '#ffffff',
  secondary: '#6f655c',
  accent: '#e9b47f',

  semantic: {
    success: '#2f7a4f',
    warning: '#9a5b00',
    error: '#b3261e',
    info: '#4a423c',
  },

  light: {
    background: '#ebe8e3',
    surface: '#fbfaf8',
    surfaceElevated: '#ffffff',
    text: '#2f2925',
    textSecondary: '#6f655c',
    border: '#8c8279',
    divider: '#e6e2dc',
    focusRing: '#4a423c',
  },

  dark: {
    background: '#1c1a17',
    surface: '#25221e',
    surfaceElevated: '#2c2824',
    text: '#f4efe8',
    textSecondary: '#a59a8c',
    border: '#80766a',
    divider: '#3a352f',
    focusRing: '#e8dccb',
    brandFill: '#e8dccb',
    onBrandFill: '#1c1a17',
    dangerText: '#e8826f',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'flier',
  },
};
