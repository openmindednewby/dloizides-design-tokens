/**
 * `@dloizides/design-tokens` — framework-agnostic design-token source.
 *
 * One typed {@link DesignTokens} set per app (`presets/`), each seeded from that
 * app's CURRENT values, emitted in three forms from one source:
 * - {@link toCssVars} — CSS custom properties (`:root {}`) for vanilla-JS stacks.
 * - {@link toRnTheme} — a `TenantThemeConfig`-compatible object for RN-web.
 * - {@link toTailwindPreset} — a Tailwind preset for the DOM-React ThemeStudio.
 * - {@link toUiTheme} — the shared RN UI kit's `UiTheme`, carried losslessly.
 */

// Token shape
export type {
  DesignTokens,
  ModeColors,
  SemanticColors,
  StatusChartColors,
  Typography,
  Radii,
  Shadows,
  Branding,
  Motion,
  MotionDurations,
  MotionEasing,
  MotionEasings,
  MotionSpring,
  MotionSprings,
  ContrastMoreOverrides,
  TokenExtensions,
  ShellColors,
  BrandExtras,
  InkScale,
  WorkspaceExtras,
  VerdictColors,
  ModuleColor,
  ModuleColors,
  ModuleSurfaceColors,
} from './types';

// Motion tokens (durations + easings). App-agnostic default; `@dloizides/ui-motion`
// reads this to build its RN `Easing.bezier(...)` map, and web/CSS consumers read the
// `.css` timing-function strings. Optional on `DesignTokens.motion` (back-compat).
export { DEFAULT_MOTION } from './motion';

// Overlay stacking scale, built around react-native-web's fixed Modal layer (9999).
export { Z_INDEX, Z_INDEX_ORDER, RN_WEB_MODAL_Z_INDEX } from './zIndex';
export type { ZIndexLayer } from './zIndex';

// The one fleet focus ring (FOCUS-RING-1 "One focus ring across the shared kit"): geometry,
// a contrast-checked colour resolver over the mode's `focusRing` token, and a keyboard-focus test.
export { FOCUS_RING, resolveFocusRingColor, focusRingOutline, isFocusVisible } from './focusRing';
export type { FocusRingColorInput, FocusRingOutline } from './focusRing';
export { controlBorderOf } from './controlBorder';
export type { ControlBorderTheme } from './controlBorder';

// CSS-variable name maps (the cross-stack naming contract)
export {
  DEFAULT_CSS_VAR_NAMES,
  HARBOR_CSS_VAR_NAMES,
  INTERVIEWPREP_CSS_VAR_NAMES,
} from './varNames';
export type { CssVarNames } from './varNames';

// Emitters
export { toCssVars } from './emit/toCssVars';
export type { ToCssVarsOptions } from './emit/toCssVars';
export { toRnTheme } from './emit/toRnTheme';
export type { RnThemeConfig } from './emit/toRnTheme';
export { toTailwindPreset } from './emit/toTailwindPreset';
export type { TailwindColors, TailwindPreset } from './emit/toTailwindPreset';
export { toUiTheme, UI_TINT_STEP, UI_MAIN_STEP, UI_DEEP_STEP, CONTROL_BORDER_SCALE, TEXT_LINK_SCALE } from './emit/toUiTheme';
export type {
  UiThemeConfig,
  UiThemeColors,
  UiThemePalette,
  UiThemeSemantic,
  UiColorScale,
  UiThemeMode,
} from './emit/toUiTheme';

// App presets
export {
  HARBOR_TOKENS,
  EREVNA_TOKENS,
  KATALOGOS_TOKENS,
  DIGITALKIN_TOKENS,
  NEXTGAME_TOKENS,
  SELIDA_TOKENS,
  INTERVIEWPREP_TOKENS,
  FLIER_TOKENS,
  JINX_TOKENS,
  BRONZE_APP_TOKENS,
  BRONZE_TOKENS,
  BRONZE_CSS_VAR_NAMES,
  BRONZE_CSS_VARS,
  PRESETS,
} from './presets';

export { MODULE_COLORS, MODULE_SURFACE_COLORS } from './moduleColors';

// WCAG contrast maths. Exported so consumers that let users OVERRIDE tokens at
// runtime (per-tenant theming) can validate the override with the same maths
// that guards the shipped presets, instead of re-deriving it.
export {
  AA_NORMAL_TEXT_RATIO,
  AA_LARGE_TEXT_RATIO,
  AA_NON_TEXT_RATIO,
  contrastRatio,
  relativeLuminance,
  meetsContrast,
  isHexColor,
} from './contrast';

// On-brand foreground DERIVATION. Exported so a consumer that accepts a brand
// colour at RUNTIME (a per-tenant branding endpoint) derives its foreground with
// the same maths that guards the shipped presets — the runtime path is how an AA
// failure re-enters a codebase whose static presets all pass.
export {
  ON_BRAND_LIGHT_INK,
  ON_BRAND_DARK_INK,
  resolveOnBrand,
  onBrandRatio,
  canCarryAccessibleInk,
} from './onBrand';

// The first step of a colour scale that reads at AA on a given ground, in light and dark themes.
export { readableScaleInk } from './readableScaleInk';
export { chartBarInk, CHART_INK_STEPS } from './chartInk';
export type { ColorStepScale } from './readableScaleInk';
export { brandRoles, brandRolePairs } from './brandRoles';
export type { BrandRoles, BrandRolePair } from './brandRoles';
export { CONTROL_GAP_PX, CONTROL_HEIGHT_PX, CONTROL_ROW_BOX, CONTROL_ROW_PADDING_PX, CONTROL_ROW_PADDING_X_PX, CONTROL_SIZE, TAP_TARGET_PX } from './controlSize';
export type { ControlSizeMetrics } from './controlSize';
export { CHIP_HEIGHT_PX, CHIP_SIZE, chipPaddingVertical } from './chipSize';
export type { ChipSizeMetrics } from './chipSize';
