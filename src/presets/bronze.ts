import { toCssVars } from '../emit/toCssVars';
import type { DesignTokens } from '../types';
import type { CssVarNames } from '../varNames';

export const BRONZE_TOKENS: DesignTokens = {
  primary: '#8A6012',
  onBrand: '#FFFFFF',
  secondary: '#1F3A5F',
  accent: '#E8C36A',

  semantic: {
    success: '#2f7a4f',
    warning: '#8A6012',
    error: '#b3261e',
    info: '#1F3A5F',
  },

  light: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceMuted: '#F4EFE1',
    text: '#1F3A5F',
    textSecondary: '#4A5B73',
    border: '#4A5B73',
    divider: '#C3CCD8',
    focusRing: '#8A6012',
    brandFill: '#8A6012',
    onBrandFill: '#FFFFFF',
    successText: '#24613F',
    successFill: '#E3F0E8',
    dangerText: '#B3261E',
    dangerFill: '#F8E4DD',
  },

  dark: {
    background: '#0F1B2D',
    surface: '#0F1B2D',
    surfaceElevated: '#18263B',
    surfaceMuted: '#22324A',
    text: '#F4EFE1',
    textSecondary: '#C3CCD8',
    textTertiary: '#8C9AAE',
    border: '#8C9AAE',
    divider: '#3A4A62',
    focusRing: '#E8C36A',
    brandFill: '#E8C36A',
    onBrandFill: '#0F1B2D',
    dangerText: '#f4978e',
  },

  typography: {
    fontFamily: "'Jost', 'Source Sans 3', system-ui, -apple-system, 'Segoe UI', sans-serif",
    headingScale: 1,
  },

  radii: {
    xs: '4px',
    sm: '6px',
    md: '6px',
    lg: '8px',
    pill: '999px',
  },

  shadows: {
    sm: 'none',
    md: 'none',
    pop: '0 8px 24px -10px rgba(138, 96, 18, 0.7)',
  },

  motion: {
    durations: { instant: 0, fast: 120, base: 180, slow: 360 },
    easings: {
      standard: { css: 'cubic-bezier(0.23,1,0.32,1)', bezier: [0.23, 1, 0.32, 1] },
      decelerate: { css: 'cubic-bezier(0,0,0,1)', bezier: [0, 0, 0, 1] },
      accelerate: { css: 'cubic-bezier(0.3,0,1,1)', bezier: [0.3, 0, 1, 1] },
    },
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'bronze',
  },
};

export const BRONZE_CSS_VAR_NAMES: CssVarNames = {
  primary: '--mc-primary',
  secondary: '--mc-secondary',
  accent: '--mc-accent',
  onBrand: '--mc-on-primary',
  lightBackground: '--mc-bg',
  lightSurface: '--mc-surface',
  lightSurfaceElevated: '--mc-surface-elevated',
  lightSurfaceMuted: '--mc-surface-muted',
  lightText: '--mc-text',
  lightTextSecondary: '--mc-text-secondary',
  lightBorder: '--mc-border',
  lightDivider: '--mc-divider',
  lightFocusRing: '--mc-focus-ring',
  lightBrandFill: '--mc-brand-fill',
  lightOnBrandFill: '--mc-on-brand-fill',
  lightSuccessText: '--mc-success-text',
  lightSuccessFill: '--mc-success-fill',
  lightDangerText: '--mc-danger-text',
  lightDangerFill: '--mc-danger-fill',
  darkBackground: '--mc-dark-bg',
  darkSurface: '--mc-dark-surface',
  darkSurfaceElevated: '--mc-dark-surface-elevated',
  darkSurfaceMuted: '--mc-dark-surface-muted',
  darkText: '--mc-dark-text',
  darkTextSecondary: '--mc-dark-text-secondary',
  darkTextTertiary: '--mc-dark-text-tertiary',
  darkBorder: '--mc-dark-border',
  darkDivider: '--mc-dark-divider',
  darkFocusRing: '--mc-dark-focus-ring',
  darkBrandFill: '--mc-dark-brand-fill',
  darkOnBrandFill: '--mc-dark-on-brand-fill',
  darkDangerText: '--mc-dark-danger-text',
};

export const BRONZE_CSS_VARS: string = toCssVars(BRONZE_TOKENS, BRONZE_CSS_VAR_NAMES, { darkSelector: ':root' });
