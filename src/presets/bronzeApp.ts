import type { DesignTokens, Radii } from '../types';

import { BRONZE_TOKENS } from './bronze';

const TEXT_FONT = "'Hanken Grotesk', 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif";

const APP_RADII: Radii = {
  xs: '4px',
  sm: '6px',
  md: '12px',
  lg: '20px',
  pill: '999px',
  card: '20px',
  panel: '16px',
  row: '12px',
  control: '999px',
  badge: '999px',
};

/** The bronze preset for a working app: grey page, white cards, fine lines, a navy main action and round corners. */
export const BRONZE_APP_TOKENS: DesignTokens = {
  ...BRONZE_TOKENS,
  primary: '#1F3A5F',
  secondary: '#8A6012',
  light: {
    ...BRONZE_TOKENS.light,
    background: '#EEF1F5',
    text: '#14243C',
    border: '#DDE3EB',
    divider: '#DDE3EB',
    controlBorder: '#8492A6',
    quietControlBorder: '#8492A6',
    brandFill: '#1F3A5F',
  },
  typography: { fontFamily: TEXT_FONT, headingScale: 1, textFont: TEXT_FONT },
  radii: APP_RADII,
  branding: { ...BRONZE_TOKENS.branding, presetId: 'bronze-app' },
};
