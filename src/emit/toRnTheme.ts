import type { Branding, DesignTokens, ModeColors } from '../types';

/**
 * The RN-web theme-config shape. Structurally compatible with
 * `@dloizides/tenant-theme-web`'s `TenantThemeConfig` (and each RN app's local
 * `TenantThemeConfig`), so a preset can be dropped in as the `defaultThemeConfig`
 * fallback without any mapping. Semantic and typography are optional (an RN app
 * may leave them unset, exactly as the current `default` preset does).
 */
export interface RnThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  semantic?: { success?: string; warning?: string; error?: string; info?: string };
  light: ModeColors;
  dark: ModeColors;
  typography?: { fontFamily?: string; headingScale?: number };
  branding: Branding;
}

/**
 * Emit a {@link DesignTokens} as an RN-web `TenantThemeConfig`-compatible object.
 * Only the core fields are projected; the `radii`/`shadows`/`extensions`
 * supersets are intentionally dropped (RN-web has no centralized token for them).
 * `typography` is included only when the preset defines it, so a preset with no
 * typography yields a config with no `typography` key — byte-identical to the RN
 * apps' current `DEFAULT_THEME_CONFIG`.
 */
export function toRnTheme(tokens: DesignTokens): RnThemeConfig {
  const config: RnThemeConfig = {
    primary: tokens.primary,
    secondary: tokens.secondary,
    accent: tokens.accent,
    semantic: { ...tokens.semantic },
    light: { ...tokens.light },
    dark: { ...tokens.dark },
    branding: { ...tokens.branding },
  };
  if (tokens.typography !== undefined) {
    config.typography = {
      fontFamily: tokens.typography.fontFamily,
      headingScale: tokens.typography.headingScale,
    };
  }
  return config;
}
