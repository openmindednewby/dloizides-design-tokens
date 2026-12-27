import type { DesignTokens } from '../types';

/**
 * Digital Kin (Greek digital-literacy guide site) tokens.
 *
 * Seeded from the Figma `Typography & Colors Style Guide` (design spec §8): green
 * `#007E4A`, yellow `#FFAB00`, black, white. Unlike the harbor/erevna/katalogos
 * presets — which were extracted byte-for-byte from an existing running app — this
 * preset is authored from the brand source, because the app does not exist yet.
 * That difference is not cosmetic: those presets must preserve their app's current
 * pixels, so their AA failures are frozen in `KNOWN_GAPS`. This one has no pixels
 * to preserve, so it is held to the floor the guard actually asks for wherever
 * that is arithmetically reachable (see `border` below).
 *
 * THE ACCENT IS A HIGHLIGHT, NOT A BUTTON COLOUR. `#FFAB00` is light: white text
 * on it measures 1.90:1, nowhere near the 4.5:1 AA floor. It carries stars,
 * focus rings, underlines and small ornaments, always with DARK ink on top
 * (`light.text` on it measures 9.81:1). `digitalkin.test.ts` asserts BOTH halves
 * of that, so "just make the CTA yellow" fails the build rather than shipping
 * unreadable.
 *
 * TYPOGRAPHY (spec D21): Geologica ONLY. It covers Greek, Latin, Cyrillic and
 * Vietnamese, and its `CRSV`/`SHRP` variable axes supply the display voice that
 * DynaPuff would otherwise have provided. DynaPuff has NO Greek glyphs at all, and
 * because browser font fallback is per-GLYPH rather than per-element, a heading
 * like "Digital Kin — Ξεκινήστε εδώ" would render the Latin half in DynaPuff and
 * the Greek half in an arbitrary system font, inside one element. It is therefore
 * deliberately absent from this file: it exists only inside `wordmark.svg`, whose
 * text is converted to vector paths and loads no font at all.
 *
 * Three deliberate divergences from the raw Figma palette, all for AA contrast on
 * an audience of older users who are frequently outdoors:
 *   * `light.textSecondary` is `#5A5A5A` (6.41:1 on the `#F5F7F5` card, its worst
 *     surface) rather than a mid grey. A muted grey that fails AA is the single
 *     most common way a "designed" palette becomes unreadable, and this palette's
 *     secondary text carries guide intros and difficulty labels.
 *   * `border` is darker than a decorative hairline would be — `#7E8A80` (3.34:1
 *     on white) and `#6B7D71` (3.40:1 on the raised dark surface) — so it clears
 *     WCAG 1.4.11 as an INPUT OUTLINE. The other three presets have their light
 *     borders registered as known gaps because darkening a live portal's hairlines
 *     is a visual regression; this preset ships before any pixels exist, so it
 *     takes the compliant value instead of inheriting the gap. `divider`, which
 *     is decorative only and carries no contrast requirement, stays light.
 *   * Dark-mode surfaces lift the green rather than reusing `#007E4A` as a
 *     background, which would leave no room for readable text above it.
 *
 * ONE REGISTERED GAP — `dark.semantic.error`. `semantic.error` is a SINGLE token
 * rendered as text in BOTH modes, so one hex must clear 4.5:1 against white AND
 * against `#1E2A22`. Those requirements are mutually exclusive: AA on white caps
 * its relative luminance at 0.183, AA on the raised dark surface demands at least
 * 0.267. No colour satisfies both, so this is not a value that was chosen badly —
 * it needs a mode-aware split of the token, which is a shape change to
 * `SemanticColors` affecting all four presets. Registered in
 * `presets.contrast.test.ts` with its measured ratio, exactly like the identical
 * gap in erevna/katalogos/harbor.
 */
export const DIGITALKIN_TOKENS: DesignTokens = {
  primary: '#007E4A',
  secondary: '#005532',
  accent: '#FFAB00',

  // White on the brand green measures 5.14:1 — AA for normal text, so filled
  // buttons carry white labels. Stated explicitly rather than leaning on the
  // consumer-side default, because a future primary tweak must re-prove it.
  onBrand: '#FFFFFF',

  semantic: {
    success: '#007E4A',
    warning: '#B26A00',
    error: '#B3261E',
    info: '#005532',
  },

  light: {
    background: '#FFFFFF',
    surface: '#F5F7F5',
    surfaceElevated: '#FFFFFF',
    text: '#101410',
    textSecondary: '#5A5A5A',
    border: '#7E8A80',
    divider: '#E5E9E5',
    surfaceMuted: '#EDF2ED',
  },

  dark: {
    background: '#0E1410',
    surface: '#16201A',
    surfaceElevated: '#1E2A22',
    text: '#F2F5F2',
    textSecondary: '#BFC7BF',
    border: '#6B7D71',
    divider: '#2C3A30',
    surfaceMuted: '#1A241D',
    dangerText: '#F2B8B5',
  },

  typography: {
    // Geologica Variable ships via @fontsource-variable/geologica on the public tier.
    fontFamily:
      "'Geologica Variable', 'Geologica', system-ui, -apple-system, 'Segoe UI', sans-serif",
    headingScale: 1,
  },

  radii: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '20px',
    pill: '999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(16, 20, 16, 0.06)',
    md: '0 2px 8px rgba(16, 20, 16, 0.08)',
    pop: '0 8px 24px rgba(16, 20, 16, 0.12)',
  },

  branding: {
    logoContentId: null,
    faviconContentId: null,
    presetId: 'digitalkin',
  },
};
