import { resolveOnBrand } from '../onBrand';
import type { DesignTokens } from '../types';

/** Nested colour scale emitted under `theme.extend.colors`. */
export interface TailwindColors {
  primary: string;
  secondary: string;
  accent: string;
  /**
   * The primary's contrast partner. ALWAYS emitted — derived from `primary` when
   * the preset declares no `onBrand`, so a consumer's `text-on-brand` utility
   * cannot silently resolve to its own white fallback on a pale brand.
   */
  'on-brand': string;
  success: string;
  warning: string;
  error: string;
  info: string;
  /** Status background tints. Emitted only when the preset declares them. */
  'success-bg'?: string;
  'warning-bg'?: string;
  'error-bg'?: string;
  'info-bg'?: string;
  background: string;
  surface: string;
  'surface-elevated': string;
  /** Emitted only when the preset declares `light.surfaceMuted`. */
  'surface-muted'?: string;
  text: string;
  'text-secondary': string;
  border: string;
  divider: string;
  dark: {
    background: string;
    surface: string;
    'surface-elevated': string;
    /** Emitted only when the preset declares `dark.surfaceMuted`. */
    'surface-muted'?: string;
    text: string;
    'text-secondary': string;
    border: string;
    divider: string;
  };
}

/** A Tailwind preset object: `{ theme: { extend: { … } } }`. Spread into a `tailwind.config`'s `presets`. */
export interface TailwindPreset {
  theme: {
    extend: {
      colors: TailwindColors;
      borderRadius?: Record<string, string>;
      boxShadow?: Record<string, string>;
      fontFamily?: Record<string, string[]>;
    };
  };
}

/**
 * Add the optional colour tokens, each only when the preset declares it — so a
 * preset that predates these slots emits a byte-identical colour object.
 */
function addOptionalColors(colors: TailwindColors, tokens: DesignTokens): void {
  const { semantic } = tokens;
  if (semantic.successBg !== undefined) {
    colors['success-bg'] = semantic.successBg;
  }
  if (semantic.warningBg !== undefined) {
    colors['warning-bg'] = semantic.warningBg;
  }
  if (semantic.errorBg !== undefined) {
    colors['error-bg'] = semantic.errorBg;
  }
  if (semantic.infoBg !== undefined) {
    colors['info-bg'] = semantic.infoBg;
  }
  if (tokens.light.surfaceMuted !== undefined) {
    colors['surface-muted'] = tokens.light.surfaceMuted;
  }
  if (tokens.dark.surfaceMuted !== undefined) {
    colors.dark['surface-muted'] = tokens.dark.surfaceMuted;
  }
}

/**
 * Emit a {@link DesignTokens} as a Tailwind preset for the DOM-React ThemeStudio.
 * The core colours are always present; the optional colour slots,
 * `borderRadius`/`boxShadow`/`fontFamily` are emitted only when the preset
 * defines the corresponding token.
 */
export function toTailwindPreset(tokens: DesignTokens): TailwindPreset {
  const colors: TailwindColors = {
    primary: tokens.primary,
    secondary: tokens.secondary,
    accent: tokens.accent,
    'on-brand': resolveOnBrand(tokens.primary, tokens.onBrand),
    success: tokens.semantic.success,
    warning: tokens.semantic.warning,
    error: tokens.semantic.error,
    info: tokens.semantic.info,
    background: tokens.light.background,
    surface: tokens.light.surface,
    'surface-elevated': tokens.light.surfaceElevated,
    text: tokens.light.text,
    'text-secondary': tokens.light.textSecondary,
    border: tokens.light.border,
    divider: tokens.light.divider,
    dark: {
      background: tokens.dark.background,
      surface: tokens.dark.surface,
      'surface-elevated': tokens.dark.surfaceElevated,
      text: tokens.dark.text,
      'text-secondary': tokens.dark.textSecondary,
      border: tokens.dark.border,
      divider: tokens.dark.divider,
    },
  };
  addOptionalColors(colors, tokens);

  const extend: TailwindPreset['theme']['extend'] = { colors };

  if (tokens.radii !== undefined) {
    extend.borderRadius = {
      xs: tokens.radii.xs,
      sm: tokens.radii.sm,
      DEFAULT: tokens.radii.md,
      lg: tokens.radii.lg,
      pill: tokens.radii.pill,
    };
  }
  if (tokens.shadows !== undefined) {
    extend.boxShadow = {
      sm: tokens.shadows.sm,
      DEFAULT: tokens.shadows.md,
      pop: tokens.shadows.pop,
    };
  }
  if (tokens.typography !== undefined) {
    const fontFamily: Record<string, string[]> = { sans: [tokens.typography.fontFamily] };
    if (tokens.typography.monoFamily !== undefined) {
      fontFamily.mono = [tokens.typography.monoFamily];
    }
    extend.fontFamily = fontFamily;
  }

  return { theme: { extend } };
}
