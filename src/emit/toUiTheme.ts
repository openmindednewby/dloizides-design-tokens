/**
 * Emit a {@link DesignTokens} as the shared RN UI kit's theme object — the value
 * `@dloizides/ui-feedback`'s `UiProvider` broadcasts and every kit component
 * (NavShell, DataTable, Filters, Pager, StatusBadge, ThemedTextInput, StatCard)
 * reads via `useUi()`.
 *
 * WHY THIS LIVES HERE
 * -------------------
 * Two apps (ichnos, kefi) independently wrote the same adapter, and both hit the
 * same wall: a naive projection assigns ONE value to every step of a scale, which
 * silently discards the deeper brand step and the status background tints. Each
 * then bolted a private overlay onto the result to smuggle the lost values into
 * free slots. That overlay is this function, done twice — so it belongs in the
 * token package, where the token shape that lost the values is defined.
 *
 * The emitted theme is a LOSSLESS carrier: every token the shape can express has
 * an addressable slot, so an app can round-trip its whole palette back out
 * (see the `*Colors` accessors in each app) instead of keeping a parallel static
 * copy that cannot follow a dark-mode toggle or a per-tenant brand.
 *
 * The type is declared structurally here rather than imported, exactly as
 * {@link RnThemeConfig} declares the `TenantThemeConfig` shape: this package
 * stays framework-agnostic and takes no dependency on the kit it feeds.
 */
import { AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor } from '../contrast';
import { resolveOnBrand } from '../onBrand';
import type { DesignTokens, ModeColors } from '../types';

/** Flat colour fields the kit reads directly. Mirrors `ui-feedback`'s `FeedbackThemeColors`. */
export interface UiThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
  border: string;
}

/** A colour scale. The `500` step is guaranteed; other steps are addressable. */
export interface UiColorScale {
  '500': string;
  [step: string]: string;
}

/** Brand scales. `primary` is guaranteed; other names are addressable. */
export interface UiThemePalette {
  primary: UiColorScale;
  [name: string]: UiColorScale;
}

/** Status scales. `error` is guaranteed; other names are addressable. */
export interface UiThemeSemantic {
  error: UiColorScale;
  [name: string]: UiColorScale;
}

/** The kit theme. Structurally identical to `@dloizides/ui-feedback`'s `UiTheme`. */
export interface UiThemeConfig {
  colors: UiThemeColors;
  palette: UiThemePalette;
  semantic: UiThemeSemantic;
}

/** Which mode block ({@link DesignTokens.light} / {@link DesignTokens.dark}) to project. */
export type UiThemeMode = 'light' | 'dark';

/** The soft/tint step of a scale — status background tints, muted brand fills. */
export const UI_TINT_STEP = '100';
/** The step every shipped kit component reads. */
export const UI_MAIN_STEP = '500';
/** The deep/pressed step of a scale. */
export const UI_DEEP_STEP = '700';

/** Palette scale carrying the on-brand foreground. */
const ON_BRAND_SCALE = 'onBrand';
/** Palette scale carrying the muted inset surface. */
const SURFACE_MUTED_SCALE = 'surfaceMuted';
/** Palette scale carrying the form-control border. */
export const CONTROL_BORDER_SCALE = 'controlBorder';
export const TEXT_LINK_SCALE = 'textLink';

/**
 * A colour with no distinct tint or deep variant, expressed as a full scale so
 * every step is addressable and no consumer reads `undefined`.
 */
function flat(value: string): UiColorScale {
  return { [UI_TINT_STEP]: value, [UI_MAIN_STEP]: value, [UI_DEEP_STEP]: value };
}

/**
 * A status scale: the base at `500`/`700` and its background tint at `100`.
 * Falls back to a flat scale when the preset declares no tint, so behaviour is
 * unchanged for presets that predate the `*Bg` slots.
 */
function tinted(base: string, tint: string | undefined, text?: string): UiColorScale {
  return { [UI_TINT_STEP]: tint ?? base, [UI_MAIN_STEP]: base, [UI_DEEP_STEP]: text ?? base };
}

function readableLink(primary: string, mode: ModeColors): string {
  const measurable = isHexColor(primary) && isHexColor(mode.background);
  return measurable && contrastRatio(primary, mode.background) < AA_NORMAL_TEXT_RATIO ? mode.text : primary;
}

/**
 * Project a token set onto the shared kit's theme shape.
 *
 * Every value is carried into an addressable slot:
 * - `palette.primary` / `secondary` / `accent` — the brand scales.
 * - `palette.onBrand` — the primary's contrast partner. DERIVED from `primary`
 *   via `resolveOnBrand` when the preset declares no {@link DesignTokens.onBrand},
 *   so a pale brand gets dark ink instead of the white that used to be the
 *   silent default (and which shipped a 2.14:1 button to production).
 * - `palette.surfaceMuted` — the mode's {@link ModeColors.surfaceMuted}.
 * - `palette.controlBorder` — the mode's {@link ModeColors.controlBorder}, else `border`.
 * - `semantic.*` — each status colour at `500`, its `*Bg` tint at `100`.
 *
 * @param tokens the app's token set
 * @param mode which mode block to project (default `'light'`)
 */
export function toUiTheme(tokens: DesignTokens, mode: UiThemeMode = 'light'): UiThemeConfig {
  const modeColors: ModeColors = mode === 'dark' ? tokens.dark : tokens.light;
  const { semantic } = tokens;
  return {
    colors: {
      background: modeColors.background,
      surface: modeColors.surface,
      surfaceElevated: modeColors.surfaceElevated,
      text: modeColors.text,
      textSecondary: modeColors.textSecondary,
      border: modeColors.border,
    },
    palette: {
      primary: flat(tokens.primary),
      secondary: flat(tokens.secondary),
      accent: flat(tokens.accent),
      [ON_BRAND_SCALE]: flat(resolveOnBrand(tokens.primary, tokens.onBrand)),
      [SURFACE_MUTED_SCALE]: flat(modeColors.surfaceMuted ?? modeColors.surface),
      [CONTROL_BORDER_SCALE]: flat(modeColors.controlBorder ?? modeColors.border),
      [TEXT_LINK_SCALE]: flat(readableLink(tokens.primary, modeColors)),
    },
    semantic: {
      error: tinted(semantic.error, semantic.errorBg, semantic.errorText),
      success: tinted(semantic.success, semantic.successBg, semantic.successText),
      warning: tinted(semantic.warning, semantic.warningBg, semantic.warningText),
      info: tinted(semantic.info, semantic.infoBg),
    },
  };
}
