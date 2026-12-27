import type { DesignTokens } from '../types';

export const HARBOR_TOKENS: DesignTokens = {
  primary: '#38bdf8',
  secondary: '#38bdf8',
  accent: '#38bdf8',

  semantic: {
    success: '#0c9d6c',
    warning: '#b9690a',
    error: '#d4302b',
    successBg: '#eaf2ef',
    warningBg: '#f3f0eb',
    errorBg: '#f5f0f0',
    successText: '#087453',
    warningText: '#8f5106',
    errorText: '#b3261e',
    info: '#0369a1',
  },

  light: {
    background: '#f4f6fa',
    surface: '#ffffff',
    surfaceElevated: '#f8fafc',
    text: '#0d1526',
    textSecondary: '#4a5567',
    border: '#7d8799',
    divider: '#e6e9f0',
    controlBorder: '#e1e5ec',
    sectionGround: '#f3f6f9',
    sectionLabelGround: '#1e293b',
    sectionLabelText: '#f8fafc',
    sectionEdge: '#b6c0cc',
    sectionShadow: 'rgba(15, 23, 42, .22)',
  },

  dark: {
    background: '#0b1220',
    surface: '#111a2c',
    surfaceElevated: '#111a2c',
    text: '#e8edf6',
    textSecondary: '#95a3bb',
    border: '#617089',
    divider: 'rgba(255, 255, 255, .09)',
    controlBorder: '#617089',
    dangerText: '#f08a85',
    sectionGround: '#162033',
    sectionLabelGround: '#0b1220',
    sectionLabelText: '#e8edf6',
    sectionEdge: '#0b1220',
    sectionShadow: 'rgba(0, 0, 0, .45)',
  },

  typography: {
    fontFamily: '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    monoFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    headingScale: 1,
  },

  radii: {
    xs: '7px',
    sm: '9px',
    md: '12px',
    lg: '16px',
    pill: '999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(13, 21, 38, .06)',
    md: '0 6px 20px -8px rgba(13, 21, 38, .14), 0 1px 2px rgba(13, 21, 38, .05)',
    pop: '0 24px 60px -16px rgba(13, 21, 38, .32)',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'harbor',
  },

  extensions: {
    shell: {
      background: '#0b1220',
      backgroundAlt: '#111a2c',
      line: 'rgba(255, 255, 255, .09)',
      on: '#e8edf6',
      onDim: '#95a3bb',
    },
    brand: {
      press: '#0ea5e9',
      soft: '#e0f2fe',
      ring: 'rgba(56, 189, 248, .16)',
      selected: '#0e5a7e',
    },
    ink: {
      base: '#0d1526',
      soft: '#4a5567',
      faint: '#75839a',
      overlay: '#46506220',
    },
    workspace: {
      surfaceAlt: '#f8fafc',
      lineStrong: '#d7dce6',
    },
    verdict: {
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
    },
    statusChart: {
      positive: '#334766',
      caution: '#c0512d',
      negative: '#9c2b1d',
      neutral: '#7d8799',
    },
  },
};
