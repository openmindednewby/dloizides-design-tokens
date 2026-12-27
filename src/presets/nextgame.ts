import type { DesignTokens, MotionEasing } from '../types';

/** Spec §6 ease.out — entering and on-screen moves. */
const EASE_OUT: MotionEasing = { css: 'cubic-bezier(0.2,0.8,0.2,1)', bezier: [0.2, 0.8, 0.2, 1] };
/** Spec §6 ease.in — elements leaving the screen. */
const EASE_IN: MotionEasing = { css: 'cubic-bezier(0.4,0,1,1)', bezier: [0.4, 0, 1, 1] };

/**
 * NextGame (nextgame.dloizides.com) tokens — the consumer game-recommendation app.
 *
 * WHY THIS PALETTE, AND WHY NOT THE OBVIOUS ONE
 * ---------------------------------------------
 * NextGame renders game cards from PlayStation, Xbox, Nintendo and PC side by
 * side, so the app chrome has to be legible NEXT TO PlayStation blue (#0070D1),
 * Xbox green (#107C10) and Nintendo red (#E60012) without being read as an
 * endorsement of any of them. That rules out blue, green and red as the brand
 * primary — the three colours a games product reaches for first.
 *
 * D1 "LIVING ROOM". The app is a dark console dashboard read from a couch, so
 * the dark mode is the product and its grounds are GRAPHITE (#0A0D12 canvas,
 * #121720 cards, #1A212C raised): neutral enough that box art and platform
 * badges carry the colour. On those grounds the pick/selected colour is a warm
 * AMBER fill (`dark.brandFill` #FFD37A with `onBrandFill` #1A1204), lighter than
 * the top-level signal amber so a dark label clears AA on it. The top-level
 * amber/teal/magenta triad is retained for LIGHT surfaces only (OG images,
 * email); teal and magenta are not UI chrome in the dark app. Focus is a white
 * ring, and `contrastMore` lifts the secondary text tiers and hairlines for
 * `prefers-contrast: more`.
 *
 * Explicitly NOT used: the violet/indigo ramp, which is both the estate's banned
 * AI default and, on a store page, indistinguishable from a dozen launcher UIs.
 *
 * ACCESSIBILITY. Both borders are authored to clear WCAG 1.4.11 (3:1).
 * `semantic.error` is tuned for the LIGHT surfaces and registers the usual
 * dark-mode gap; the dark app reads error text from `dark.dangerText` on
 * `dark.dangerFill` instead — one hex cannot serve error-as-text in both modes.
 */
export const NEXTGAME_TOKENS: DesignTokens = {
  /** Signal amber — the recommendation/buy colour on light surfaces. */
  primary: '#FF8C1A',
  /** Deep teal — light-surface structure and links. */
  secondary: '#0E7C86',
  /** Arcade magenta — light-surface call-out only. */
  accent: '#F5008B',

  semantic: {
    success: '#0E9E6E',
    warning: '#B26A00',
    error: '#C0281C',
    info: '#0E7C86',
    successBg: '#E3F6EE',
    warningBg: '#FBF0DE',
    errorBg: '#FBE9E6',
    infoBg: '#E2F1F3',
  },

  light: {
    background: '#FBF7F0',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFDF8',
    surfaceMuted: '#F3EDE3',
    text: '#191410',
    textSecondary: '#5A5047',
    border: '#8A7F72',
    divider: '#E3D9CB',
  },

  dark: {
    background: '#0A0D12',
    surface: '#121720',
    surfaceElevated: '#1A212C',
    surfaceMuted: '#070A0E',
    text: '#F2F4F7',
    textSecondary: '#A9B3C1',
    textTertiary: '#8C97A7',
    border: '#6B778A',
    divider: '#242C38',
    focusRing: '#FFFFFF',
    brandFill: '#FFD37A',
    onBrandFill: '#1A1204',
    successText: '#7FD6A4',
    dangerText: '#FF9E8F',
    dangerFill: '#3A1D1A',
  },

  contrastMore: {
    dark: { textSecondary: '#D5DBE3', textTertiary: '#C0C8D3', border: '#9AA5B4', divider: '#3A4452' },
    focusRingWidth: 4,
  },

  typography: {
    fontFamily: '"Barlow", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
    headingScale: 1,
  },

  radii: {
    xs: '6px',
    sm: '12px',
    md: '14px',
    lg: '22px',
    pill: '999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, .6)',
    md: '0 14px 30px -18px rgba(0, 0, 0, .8)',
    pop: '0 34px 60px -22px rgba(0, 0, 0, .9)',
  },

  /**
   * Spec §6 mapped onto the shared 4-slot shape, NOT `DEFAULT_MOTION`: D1 moves
   * are slower and softer than the portal defaults. The 90ms confirm and the
   * 400ms import-bar durations are product-event timings owned by the app
   * (nextgame-web `src/theme/d1.ts`), not tokens.
   */
  motion: {
    durations: { instant: 0, fast: 160, base: 240, slow: 320 },
    easings: { standard: EASE_OUT, decelerate: EASE_OUT, accelerate: EASE_IN },
    springs: {
      focus: { stiffness: 420, damping: 34 },
      settle: { stiffness: 260, damping: 30 },
      press: { stiffness: 500, damping: 28 },
    },
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'nextgame',
  },
};
