import { resolveOnBrand } from '../onBrand';
import type { DesignTokens, ModeColors } from '../types';
import type { CssVarNames } from '../varNames';

/** Options for {@link toCssVars}. */
export interface ToCssVarsOptions {
  /**
   * Selector for the dark-mode block. Only used when the name map defines any
   * `dark*` variables. Defaults to `:root[data-theme="dark"]`.
   */
  darkSelector?: string;
  /**
   * DARK-FIRST output. When set, `:root` carries the shared tokens plus the
   * DARK-mode colours (the site's default), and the light-mode colours move to
   * this selector (e.g. `:root[data-theme='light']`); `darkSelector` is ignored.
   * The light selector must out-rank plain `:root` (an attribute selector does),
   * so the order the blocks are loaded in does not matter.
   */
  lightSelector?: string;
}

const INDENT = '  ';
const DEFAULT_DARK_SELECTOR = ':root[data-theme="dark"]';

/** A single `  --name: value;` line, or `null` when the name or value is absent. */
function declaration(name: string | undefined, value: string | undefined): string | null {
  if (name === undefined || value === undefined) {
    return null;
  }
  return `${INDENT}${name}: ${value};`;
}

function isLine(entry: string | null): entry is string {
  return entry !== null;
}

function block(selector: string, lines: readonly string[]): string {
  return `${selector} {\n${lines.join('\n')}\n}`;
}

/** Per-mode name-map keys for each {@link ModeColors} field: `[field, lightName, darkName]`. */
const MODE_FIELDS: ReadonlyArray<readonly [keyof ModeColors, keyof CssVarNames, keyof CssVarNames]> = [
  ['background', 'lightBackground', 'darkBackground'],
  ['surface', 'lightSurface', 'darkSurface'],
  ['surfaceElevated', 'lightSurfaceElevated', 'darkSurfaceElevated'],
  ['surfaceMuted', 'lightSurfaceMuted', 'darkSurfaceMuted'],
  ['text', 'lightText', 'darkText'],
  ['textSecondary', 'lightTextSecondary', 'darkTextSecondary'],
  ['border', 'lightBorder', 'darkBorder'],
  ['divider', 'lightDivider', 'darkDivider'],
  ['textTertiary', 'lightTextTertiary', 'darkTextTertiary'],
  ['focusRing', 'lightFocusRing', 'darkFocusRing'],
  ['brandFill', 'lightBrandFill', 'darkBrandFill'],
  ['onBrandFill', 'lightOnBrandFill', 'darkOnBrandFill'],
  ['successText', 'lightSuccessText', 'darkSuccessText'],
  ['successFill', 'lightSuccessFill', 'darkSuccessFill'],
  ['dangerText', 'lightDangerText', 'darkDangerText'],
  ['dangerFill', 'lightDangerFill', 'darkDangerFill'],
];

const LIGHT_INDEX = 1;
const DARK_INDEX = 2;

/** The declared lines for one colour mode, in {@link MODE_FIELDS} order. */
function modeLines(colors: ModeColors, names: CssVarNames, nameIndex: number): string[] {
  return MODE_FIELDS.map((entry) => {
    const nameKey = entry[nameIndex] as keyof CssVarNames;
    return declaration(names[nameKey], colors[entry[0]]);
  }).filter(isLine);
}

/** Mode-agnostic lines, split where the light-first output slots the light-mode colours in. */
interface SharedLines {
  /** Brand + semantic. */
  head: string[];
  /** Radii, shadows, fonts and extensions. */
  tail: string[];
}

function sharedLines(tokens: DesignTokens, names: CssVarNames): SharedLines {
  const ext = tokens.extensions;
  const baseEntries: Array<string | null> = [
    declaration(names.primary, tokens.primary),
    declaration(names.secondary, tokens.secondary),
    declaration(names.accent, tokens.accent),
    // Always emitted (when the name map asks for it), never skipped: a missing
    // `--on-brand` sends the stylesheet to its own hardcoded fallback, which is
    // how white-on-pale-brand reached production in the first place.
    declaration(names.onBrand, resolveOnBrand(tokens.primary, tokens.onBrand)),
    declaration(names.success, tokens.semantic.success),
    declaration(names.warning, tokens.semantic.warning),
    declaration(names.error, tokens.semantic.error),
    declaration(names.info, tokens.semantic.info),
    declaration(names.successBg, tokens.semantic.successBg),
    declaration(names.warningBg, tokens.semantic.warningBg),
    declaration(names.errorBg, tokens.semantic.errorBg),
    declaration(names.infoBg, tokens.semantic.infoBg),
  ];
  const tailEntries: Array<string | null> = [
    declaration(names.radiusXs, tokens.radii?.xs),
    declaration(names.radiusSm, tokens.radii?.sm),
    declaration(names.radiusMd, tokens.radii?.md),
    declaration(names.radiusLg, tokens.radii?.lg),
    declaration(names.radiusPill, tokens.radii?.pill),
    declaration(names.shadowSm, tokens.shadows?.sm),
    declaration(names.shadowMd, tokens.shadows?.md),
    declaration(names.shadowPop, tokens.shadows?.pop),
    declaration(names.fontFamily, tokens.typography?.fontFamily),
    declaration(names.monoFamily, tokens.typography?.monoFamily),
    declaration(names.shellBackground, ext?.shell?.background),
    declaration(names.shellBackgroundAlt, ext?.shell?.backgroundAlt),
    declaration(names.shellLine, ext?.shell?.line),
    declaration(names.shellOn, ext?.shell?.on),
    declaration(names.shellOnDim, ext?.shell?.onDim),
    declaration(names.brandPress, ext?.brand?.press),
    declaration(names.brandSoft, ext?.brand?.soft),
    declaration(names.brandRing, ext?.brand?.ring),
    declaration(names.brandSelected, ext?.brand?.selected),
    declaration(names.inkBase, ext?.ink?.base),
    declaration(names.inkSoft, ext?.ink?.soft),
    declaration(names.inkFaint, ext?.ink?.faint),
    declaration(names.inkOverlay, ext?.ink?.overlay),
    declaration(names.surfaceAlt, ext?.workspace?.surfaceAlt),
    declaration(names.lineStrong, ext?.workspace?.lineStrong),
    declaration(names.ok, ext?.verdict?.ok),
    declaration(names.okSoft, ext?.verdict?.okSoft),
    declaration(names.okInk, ext?.verdict?.okInk),
    declaration(names.warn, ext?.verdict?.warn),
    declaration(names.warnSoft, ext?.verdict?.warnSoft),
    declaration(names.warnInk, ext?.verdict?.warnInk),
    declaration(names.bad, ext?.verdict?.bad),
    declaration(names.badSoft, ext?.verdict?.badSoft),
    declaration(names.badSoft2, ext?.verdict?.badSoft2),
    declaration(names.badInk, ext?.verdict?.badInk),
  ];
  return { head: baseEntries.filter(isLine), tail: tailEntries.filter(isLine) };
}

/**
 * Emit a {@link DesignTokens} as CSS custom properties.
 *
 * Light-first (default): shared tokens (brand, semantic, radii, shadows, fonts,
 * extensions) and the LIGHT-mode colours go in `:root {}`; DARK-mode colours go
 * in `darkSelector`, emitted only when the name map names at least one `dark*`
 * variable. Dark-first (`lightSelector` set): `:root {}` carries the shared
 * tokens plus the DARK-mode colours and the LIGHT-mode colours go in
 * `lightSelector`.
 */
export function toCssVars(
  tokens: DesignTokens,
  names: CssVarNames,
  options?: ToCssVarsOptions,
): string {
  const shared = sharedLines(tokens, names);
  const light = modeLines(tokens.light, names, LIGHT_INDEX);
  const dark = modeLines(tokens.dark, names, DARK_INDEX);
  const lightSelector = options?.lightSelector;

  if (lightSelector !== undefined) {
    const rootBlock = block(':root', [...shared.head, ...shared.tail, ...dark]);
    return light.length === 0 ? rootBlock : `${rootBlock}\n\n${block(lightSelector, light)}`;
  }

  // Light lines sit between semantic and radii: the order every light-first
  // consumer (Harbor's ui.css parity) was pinned against before 1.12.0.
  const baseBlock = block(':root', [...shared.head, ...light, ...shared.tail]);
  if (dark.length === 0) {
    return baseBlock;
  }
  const selector = options?.darkSelector ?? DEFAULT_DARK_SELECTOR;
  return `${baseBlock}\n\n${block(selector, dark)}`;
}
