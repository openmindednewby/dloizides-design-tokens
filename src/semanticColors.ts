/**
 * Semantic/status colours. The four base fields match `TenantThemeConfig`'s
 * `SemanticColorOverrides` exactly.
 *
 * Each base colour may also carry a `*Bg` **background tint** — the soft fill a
 * status badge, banner or row-highlight paints behind text of the base colour.
 * A tint is NOT derivable from its base (it is hand-picked for contrast), so it
 * needs its own slot; without one a status surface cannot be themed at all.
 * Optional, so existing presets are unchanged.
 */
export interface SemanticColors {
  success: string;
  warning: string;
  error: string;
  info: string;
  /** Soft background tint behind `success` content. */
  successBg?: string;
  /** Soft background tint behind `warning` content. */
  warningBg?: string;
  /** Soft background tint behind `error` content. */
  errorBg?: string;
  /** Soft background tint behind `info` content. */
  infoBg?: string;
  successText?: string;
  warningText?: string;
  errorText?: string;
}
