/**
 * CSS custom-property NAME MAPS — the cross-stack naming contract.
 *
 * `toCssVars(tokens, names)` reads a {@link DesignTokens} and a {@link CssVarNames}
 * map that says which CSS variable each token field is emitted as. A field whose
 * name is `undefined` in the map is skipped, which lets a stack emit only the
 * variables it actually consumes.
 *
 * Two maps ship:
 * - {@link DEFAULT_CSS_VAR_NAMES} — canonical kebab names (`--primary`, `--bg`, …).
 *   The dark-mode fields have names, so a dark-mode block is emitted.
 * - {@link HARBOR_CSS_VAR_NAMES} — the vanilla-JS Harbor console's existing variable
 *   names (`--brand`, `--shell`, `--ok`, `--r`, …), so `wwwroot/shared/ui.css`
 *   keeps working byte-for-byte. Core fields that Harbor expresses via an extension
 *   variable are mapped to `undefined` (skipped) to avoid emitting duplicates,
 *   and the dark-mode fields are `undefined` (Harbor has no light/dark toggle — its
 *   dark app-shell is captured in the `shell*` extension inside `:root`).
 */

/** Maps each {@link DesignTokens} field to the CSS variable it is emitted as (or `undefined` to skip). */
export interface CssVarNames {
  // brand
  primary?: string;
  secondary?: string;
  accent?: string;
  onBrand?: string;
  // semantic
  success?: string;
  warning?: string;
  error?: string;
  info?: string;
  // semantic background tints
  successBg?: string;
  warningBg?: string;
  errorBg?: string;
  infoBg?: string;
  // light-mode colours (emitted in :root)
  lightBackground?: string;
  lightSurface?: string;
  lightSurfaceElevated?: string;
  lightSurfaceMuted?: string;
  lightText?: string;
  lightTextSecondary?: string;
  lightBorder?: string;
  lightDivider?: string;
  // dark-mode colours (emitted in the dark selector block; omit all to skip the block)
  darkBackground?: string;
  darkSurface?: string;
  darkSurfaceElevated?: string;
  darkSurfaceMuted?: string;
  darkText?: string;
  darkTextSecondary?: string;
  darkBorder?: string;
  darkDivider?: string;
  // optional per-mode colours (see ModeColors): light* in the light block, dark* in the dark block
  lightTextTertiary?: string;
  darkTextTertiary?: string;
  lightFocusRing?: string;
  darkFocusRing?: string;
  lightBrandFill?: string;
  darkBrandFill?: string;
  lightOnBrandFill?: string;
  darkOnBrandFill?: string;
  lightSuccessText?: string;
  darkSuccessText?: string;
  lightSuccessFill?: string;
  darkSuccessFill?: string;
  lightDangerText?: string;
  darkDangerText?: string;
  lightDangerFill?: string;
  darkDangerFill?: string;
  // radii
  radiusXs?: string;
  radiusSm?: string;
  radiusMd?: string;
  radiusLg?: string;
  radiusPill?: string;
  // shadows
  shadowSm?: string;
  shadowMd?: string;
  shadowPop?: string;
  // fonts
  fontFamily?: string;
  monoFamily?: string;
  // extensions — shell
  shellBackground?: string;
  shellBackgroundAlt?: string;
  shellLine?: string;
  shellOn?: string;
  shellOnDim?: string;
  // extensions — brand extras
  brandPress?: string;
  brandSoft?: string;
  brandRing?: string;
  brandSelected?: string;
  // extensions — ink scale
  inkBase?: string;
  inkSoft?: string;
  inkFaint?: string;
  inkOverlay?: string;
  // extensions — workspace extras
  surfaceAlt?: string;
  lineStrong?: string;
  // extensions — verdict palette
  ok?: string;
  okSoft?: string;
  okInk?: string;
  warn?: string;
  warnSoft?: string;
  warnInk?: string;
  bad?: string;
  badSoft?: string;
  badSoft2?: string;
  badInk?: string;
}

/**
 * Canonical kebab-case variable names. A stack with no existing CSS-variable
 * convention (or a fresh consumer) should adopt these. Extension fields are
 * omitted because the RN/DOM presets carry no extensions.
 */
export const DEFAULT_CSS_VAR_NAMES: CssVarNames = {
  primary: '--primary',
  secondary: '--secondary',
  accent: '--accent',
  onBrand: '--on-brand',
  success: '--success',
  warning: '--warning',
  error: '--error',
  info: '--info',
  successBg: '--success-bg',
  warningBg: '--warning-bg',
  errorBg: '--error-bg',
  infoBg: '--info-bg',
  lightBackground: '--background',
  lightSurface: '--surface',
  lightSurfaceElevated: '--surface-elevated',
  lightSurfaceMuted: '--surface-muted',
  lightText: '--text',
  lightTextSecondary: '--text-secondary',
  lightBorder: '--border',
  lightDivider: '--divider',
  darkBackground: '--background',
  darkSurface: '--surface',
  darkSurfaceElevated: '--surface-elevated',
  darkSurfaceMuted: '--surface-muted',
  darkText: '--text',
  darkTextSecondary: '--text-secondary',
  darkBorder: '--border',
  darkDivider: '--divider',
  darkDangerText: '--error',
  radiusXs: '--radius-xs',
  radiusSm: '--radius-sm',
  radiusMd: '--radius',
  radiusLg: '--radius-lg',
  radiusPill: '--radius-pill',
  shadowSm: '--shadow-sm',
  shadowMd: '--shadow',
  shadowPop: '--shadow-pop',
  fontFamily: '--font',
  monoFamily: '--font-mono',
};

/**
 * The Harbor console's existing `wwwroot/shared/ui.css` variable names. Emitting the
 * `harbor` preset with this map reproduces Harbor's current `:root` byte-for-byte, so
 * ui.css keeps working with zero visual change.
 *
 * Core fields that Harbor already expresses through an extension variable are mapped
 * to `undefined` to avoid duplicate declarations:
 * - `secondary`/`accent` — Harbor has a single brand; ui.css never reads them.
 * - `success`/`warning`/`error`/`info` — emitted via the verdict extension
 *   (`--ok`/`--warn`/`--bad`); `info` has no Harbor variable.
 * - `light.surfaceElevated` → via `workspace.surfaceAlt` (`--surface-2`).
 * - `light.text` → via `ink.base` (`--ink`); `light.textSecondary` → `ink.soft`.
 * - `light.divider` — Harbor reuses `--line`, so no separate variable.
 * - all `dark*` — Harbor has no dark-mode toggle (its shell lives in the extension).
 */
export const HARBOR_CSS_VAR_NAMES: CssVarNames = {
  primary: '--brand',
  // secondary/accent intentionally omitted (single-brand console)
  // semantic emitted via verdict extension; info has no Harbor variable
  lightBackground: '--bg',
  lightSurface: '--surface',
  // lightSurfaceElevated via workspace.surfaceAlt (--surface-2)
  // lightText via ink.base (--ink); lightTextSecondary via ink.soft (--ink-soft)
  lightBorder: '--line',
  // lightDivider reuses --line
  // dark* omitted (no dark-mode toggle)
  radiusXs: '--r-xs',
  radiusSm: '--r-sm',
  radiusMd: '--r',
  radiusLg: '--r-lg',
  radiusPill: '--r-pill',
  shadowSm: '--sh-1',
  shadowMd: '--sh-2',
  shadowPop: '--sh-pop',
  fontFamily: '--font',
  monoFamily: '--mono',
  shellBackground: '--shell',
  shellBackgroundAlt: '--shell-2',
  shellLine: '--shell-line',
  shellOn: '--on-shell',
  shellOnDim: '--on-shell-dim',
  brandPress: '--brand-press',
  brandSoft: '--brand-soft',
  brandRing: '--brand-ring',
  brandSelected: '--sel',
  inkBase: '--ink',
  inkSoft: '--ink-soft',
  inkFaint: '--ink-faint',
  inkOverlay: '--ink-2',
  surfaceAlt: '--surface-2',
  lineStrong: '--line-strong',
  ok: '--ok',
  okSoft: '--ok-soft',
  okInk: '--ok-ink',
  warn: '--warn',
  warnSoft: '--warn-soft',
  warnInk: '--warn-ink',
  bad: '--bad',
  badSoft: '--bad-soft',
  badSoft2: '--bad-soft2',
  badInk: '--bad-ink',
};

/**
 * InterviewPrep's existing `sites/portal/theme.css` variable names. InterviewPrep is
 * DARK-FIRST (dark on `:root`, light under `:root[data-theme='light']`), so emit with
 * `toCssVars(INTERVIEWPREP_TOKENS, INTERVIEWPREP_CSS_VAR_NAMES, { lightSelector:
 * ":root[data-theme='light']" })`. `darkSelector` alone cannot express it: a later
 * `:root` dark block would override the light values in both modes.
 *
 * Covers only the variables that have a token field. Every brand/status colour in
 * theme.css differs per mode, so it is carried by a per-mode field (`brandFill` ->
 * `--primary`, `dangerFill` -> `--status-error`, ...) and the top-level single-value
 * fields are left unnamed. Mode-specific shadows and the app-only variables
 * (`--space-*`, `--code-*`, `--line-*`, `--xp-*`, alpha tints) stay hand-written.
 */
export const INTERVIEWPREP_CSS_VAR_NAMES: CssVarNames = {
  lightBackground: '--bg',
  lightSurface: '--panel',
  lightSurfaceElevated: '--card',
  lightSurfaceMuted: '--surface-muted',
  lightText: '--text',
  lightTextSecondary: '--text-muted',
  lightTextTertiary: '--text-secondary',
  lightBorder: '--border',
  lightDivider: '--border-soft',
  lightFocusRing: '--focus-ring',
  lightBrandFill: '--primary',
  lightOnBrandFill: '--primary-on',
  lightSuccessText: '--status-success-text',
  lightDangerText: '--status-error-text',
  lightDangerFill: '--status-error',
  darkBackground: '--bg',
  darkSurface: '--panel',
  darkSurfaceElevated: '--card',
  darkSurfaceMuted: '--surface-muted',
  darkText: '--text',
  darkTextSecondary: '--text-muted',
  darkTextTertiary: '--text-secondary',
  darkBorder: '--border',
  darkDivider: '--border-soft',
  darkFocusRing: '--focus-ring',
  darkBrandFill: '--primary',
  darkOnBrandFill: '--primary-on',
  darkSuccessText: '--status-success-text',
  darkDangerText: '--status-error-text',
  darkDangerFill: '--status-error',
  // radiusXs omitted: theme.css has no xs step
  radiusSm: '--radius-sm',
  radiusMd: '--radius-md',
  radiusLg: '--radius-lg',
  radiusPill: '--radius-full',
  fontFamily: '--font-sans',
  monoFamily: '--font-mono',
};
