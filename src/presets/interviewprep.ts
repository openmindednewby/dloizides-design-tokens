import type { DesignTokens } from '../types';

/**
 * InterviewPrep (interview-prep-hub.dloizides.com) tokens, seeded from
 * `InterviewPrep/sites/portal/theme.css` as of 2026-09-29 (REDESIGN-IP-1, owner
 * decision Q-TOKENS "New interviewprep preset"), so emitting it changes nothing on
 * the site.
 *
 * DARK-FIRST. theme.css declares the dark palette on `:root` and the light one on
 * `:root[data-theme='light']`; emit with `lightSelector` (see
 * `INTERVIEWPREP_CSS_VAR_NAMES`). Every brand/status colour differs by mode, so the
 * site-facing values live in the per-mode fields (`brandFill`, `dangerFill`, ...).
 * The top-level single-value fields follow the nextgame precedent and carry the
 * LIGHT values, for RN / OG-image consumers:
 * - `primary`/`accent` `#c0512d` (light --primary / --accent); `onBrand` white, 4.71:1.
 * - `secondary` `#1f9d8a` (light --accent-2 teal).
 * - `semantic.error` `#b91c1c` = light --status-error-text, the TEXT-tuned red (the
 *   contrast guard reads semantic.error as text); the light FILL `#dc2626` is
 *   `light.dangerFill`.
 *
 * `textSecondary` = --text-muted, `textTertiary` = --text-secondary (the lighter tier
 * in light mode). `border`/`divider`/`surfaceMuted`/`focusRing` are rgba overlays in
 * theme.css and are kept verbatim. No `shadows`: theme.css shadows differ per mode and
 * the token shape has one set. `radii.xs` has no theme.css step: it aliases `sm` and
 * the name map does not emit it.
 */
export const INTERVIEWPREP_TOKENS: DesignTokens = {
  primary: '#c0512d',
  secondary: '#1f9d8a',
  accent: '#c0512d',
  onBrand: '#ffffff',
  semantic: {
    success: '#148a3f',
    warning: '#b45309',
    error: '#b91c1c',
    info: '#2563eb',
    successBg: 'rgba(20, 138, 63, 0.12)',
    warningBg: 'rgba(180, 83, 9, 0.12)',
    errorBg: 'rgba(220, 38, 38, 0.12)',
    infoBg: 'rgba(37, 99, 235, 0.12)',
  },
  light: {
    background: '#f7f1ea',
    surface: '#ffffff',
    surfaceElevated: '#fef7f0',
    surfaceMuted: 'rgba(15, 23, 42, 0.04)',
    text: '#1a2332',
    textSecondary: '#4b5c6e',
    textTertiary: '#5a6b7d',
    border: 'rgba(15, 23, 42, 0.15)',
    divider: 'rgba(15, 23, 42, 0.1)',
    focusRing: 'rgba(192, 81, 45, 0.5)',
    brandFill: '#c0512d',
    onBrandFill: '#ffffff',
    successText: '#166534',
    dangerText: '#b91c1c',
    dangerFill: '#dc2626',
  },
  dark: {
    background: '#0b121a',
    surface: '#121a24',
    surfaceElevated: '#162030',
    surfaceMuted: 'rgba(148, 163, 184, 0.08)',
    text: '#f1f5f9',
    textSecondary: '#a1b0c4',
    textTertiary: '#a1b0c4',
    border: 'rgba(148, 163, 184, 0.2)',
    divider: 'rgba(148, 163, 184, 0.15)',
    focusRing: 'rgba(255, 138, 91, 0.6)',
    brandFill: '#ff8a5b',
    onBrandFill: '#0f172a',
    successText: '#4ade80',
    dangerText: '#f87171',
    dangerFill: '#ef4444',
  },
  typography: {
    fontFamily: "'Atkinson Hyperlegible Next', system-ui, -apple-system, 'Segoe UI', sans-serif",
    monoFamily: "'Atkinson Hyperlegible Mono', ui-monospace, SFMono-Regular, Consolas, monospace",
    headingScale: 1,
  },
  radii: {
    xs: '0.375rem',
    sm: '0.375rem',
    md: '0.75rem',
    lg: '1rem',
    pill: '9999px',
  },
  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'interviewprep',
  },
};
