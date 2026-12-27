import type { SectionCardColors } from './sectionCardColors';
import type { StatusRoleColors } from './statusRoleColors';

/**
 * Token shape for `@dloizides/design-tokens`.
 *
 * This package is a framework-agnostic design-token **source**. It owns the
 * token *shape* and ships one typed token set per app (see `presets/`), each
 * seeded byte-for-byte from that app's CURRENT values so adoption is a
 * behaviour-preserving extraction — nothing changes visually.
 *
 * The CORE fields (`primary`/`secondary`/`accent`/`semantic`/`light`/`dark`/
 * `typography`/`branding`) intentionally mirror `@dloizides/tenant-theme-web`'s
 * `TenantThemeConfig` so per-tenant theme overrides layer cleanly on top of a
 * preset. The `radii`/`shadows`/`extensions` groups are OPTIONAL supersets used
 * by richer stacks (currently the vanilla-JS Harbor console); RN-web apps that have
 * no centralized radius/shadow/shell tokens simply omit them.
 *
 * Values only. No components.
 */

import type { BrandExtras } from './brandExtras';
import type { SemanticColors } from './semanticColors';
import type { Radii, Typography } from './shapeTokens';
import type { StatusChartColors } from './statusChartColors';

export type { BrandExtras, Radii, SemanticColors, StatusChartColors, Typography };

/**
 * Mode-specific colour tokens shared by both light and dark configurations.
 * Field names match `TenantThemeConfig`'s `ThemeModeColors` exactly. All values
 * are CSS colour strings (hex, rgb, rgba).
 */
export interface ModeColors extends SectionCardColors, StatusRoleColors {
  /** Page/body background */
  background: string;
  /** Cards, panels */
  surface: string;
  /** Modals, dropdowns, raised surfaces */
  surfaceElevated: string;
  /** Primary text */
  text: string;
  /** Secondary/muted text */
  textSecondary: string;
  /** Default borders */
  border: string;
  /** Divider lines */
  divider: string;
  /** Border of form controls (select, input trigger). Consumers fall back to `border`. */
  controlBorder?: string;
  /** Border of quiet controls in a theme without a `controlBorder` palette slot. Omitted, they use `border`. */
  quietControlBorder?: string;
  /**
   * Subtle inset surface — table header rows, chips, wells. Distinct from both
   * `surface` (cards) and `surfaceElevated` (modals): it recedes rather than
   * lifts. Optional; consumers fall back to `surface` when a preset omits it.
   */
  surfaceMuted?: string;
  /** Third text tier — unavailable/"same" labels. Consumers fall back to `textSecondary`. */
  textTertiary?: string;
  /** Keyboard/gamepad focus ring colour. Consumers fall back to `text`. */
  focusRing?: string;
  /** Mode-specific brand FILL (CTA, selected item) when the top-level `primary` does not suit this mode's ground. */
  brandFill?: string;
  /** Text on `brandFill`. Required whenever `brandFill` is set; only the nextgame preset test measures the pair. */
  onBrandFill?: string;
}

/** Elevation scale. Values are full CSS `box-shadow` strings. */
export interface Shadows {
  sm: string;
  md: string;
  pop: string;
}

/**
 * Animation durations, in milliseconds (numbers, not CSS strings — RN `Animated`
 * takes numeric `duration`, and a web consumer can append `'ms'` trivially).
 *
 * `instant` is `0` on purpose: it is the value every primitive collapses to under
 * reduced-motion, so callers can reference one named token instead of a bare `0`.
 */
export interface MotionDurations {
  /** No animation — the reduced-motion / prefers-reduced target (0). */
  instant: number;
  /** Micro-interactions: press feedback, hover (140ms). */
  fast: number;
  /** The default transition — enter/exit, expand/collapse (200ms). */
  base: number;
  /** Larger surfaces / deliberate reveals (300ms). */
  slow: number;
}

/**
 * One easing curve, in the two forms the two runtimes need:
 * - `css` — a `cubic-bezier(...)` timing-function string for web/CSS consumers.
 * - `bezier` — the four control points, so an RN consumer can build the matching
 *   `Easing.bezier(...)` (RN has no way to consume the CSS string directly).
 *
 * Keeping both in one token guarantees web and native animate on the SAME curve.
 */
export interface MotionEasing {
  /** Web CSS `timing-function` string, e.g. `'cubic-bezier(0.2,0,0,1)'`. */
  css: string;
  /** Cubic-bezier control points `[x1,y1,x2,y2]` for RN `Easing.bezier(...)`. */
  bezier: readonly [number, number, number, number];
}

/**
 * The named easing curves (Material-like):
 * - `standard` — symmetric ease for on-screen moves that stay on screen.
 * - `decelerate` — fast-in / soft-stop, for elements ENTERING the screen.
 * - `accelerate` — soft-start / fast-out, for elements LEAVING the screen.
 */
export interface MotionEasings {
  standard: MotionEasing;
  decelerate: MotionEasing;
  accelerate: MotionEasing;
}

/** Spring parameters (mass 1) for RN `Animated.spring`. */
export interface MotionSpring {
  stiffness: number;
  damping: number;
}

/** Named springs: `focus` for a focus move, `settle` for layout settling, `press` for confirm feedback. */
export interface MotionSprings {
  focus: MotionSpring;
  settle: MotionSpring;
  press: MotionSpring;
}

/**
 * Motion token group — durations + easings. Framework-agnostic values only; the
 * RN `Animated`/`Easing` wiring lives in `@dloizides/ui-motion`, which reads these.
 *
 * OPTIONAL on {@link DesignTokens} and shipped as a standalone {@link DEFAULT_MOTION}
 * constant, so consumers that don't animate are unaffected and presets need not
 * declare it (motion is app-agnostic — the same curves fit every app).
 */
export interface Motion {
  durations: MotionDurations;
  easings: MotionEasings;
  /** Optional named springs. Absent from {@link DEFAULT_MOTION}; presets that animate with springs set them. */
  springs?: MotionSprings;
}

/** Branding asset references (ContentService GUIDs). Matches `TenantThemeConfig`'s `BrandingConfig`. */
export interface Branding {
  logoContentId: string | null;
  faviconContentId: string | null;
  presetId: string | null;
}

/**
 * A dark app-shell layered over a light workspace. This is a Stack-A (Harbor
 * console) concept, not part of the `TenantThemeConfig` contract.
 */
export interface ShellColors {
  /** Shell base (`--shell`) */
  background: string;
  /** Shell raised (`--shell-2`) */
  backgroundAlt: string;
  /** Shell hairline (`--shell-line`) */
  line: string;
  /** On-shell text (`--on-shell`) */
  on: string;
  /** On-shell dim text (`--on-shell-dim`) */
  onDim: string;
}

/** Ink (dark-on-light text) scale. Stack-A extension. */
export interface InkScale {
  /** Primary ink (`--ink`) */
  base: string;
  /** Soft ink (`--ink-soft`) */
  soft: string;
  /** Faint ink (`--ink-faint`) */
  faint: string;
  /** Ink overlay tint (`--ink-2`) */
  overlay: string;
}

/** Extra light-workspace surfaces/lines. Stack-A extension. */
export interface WorkspaceExtras {
  /** Alt surface (`--surface-2`) */
  surfaceAlt: string;
  /** Strong line (`--line-strong`) */
  lineStrong: string;
}

/**
 * Sanctions-verdict palette (clear / review / block), each with a base, a soft
 * background tint, and an ink tone. Stack-A (Harbor) extension.
 */
export interface VerdictColors {
  ok: string;
  okSoft: string;
  okInk: string;
  warn: string;
  warnSoft: string;
  warnInk: string;
  bad: string;
  badSoft: string;
  /** Secondary block-soft tint (`--bad-soft2`) */
  badSoft2: string;
  badInk: string;
}

/** Optional stack-specific token groups not covered by the `TenantThemeConfig` core. */
export interface TokenExtensions {
  shell?: ShellColors;
  brand?: BrandExtras;
  ink?: InkScale;
  workspace?: WorkspaceExtras;
  verdict?: VerdictColors;
  statusChart?: StatusChartColors;
}

/**
 * Overrides applied when the user asks for more contrast (`prefers-contrast: more`).
 * Partial per mode: only the fields that change. Optional; presets without it get none.
 */
export interface ContrastMoreOverrides {
  light?: Partial<ModeColors>;
  dark?: Partial<ModeColors>;
  /** Focus ring width in px under increased contrast. */
  focusRingWidth?: number;
}

/**
 * One app's complete token set. The single source the three emitters read.
 * Core fields align with `TenantThemeConfig`; optional groups are supersets.
 */
export interface DesignTokens {
  /** Brand primary colour */
  primary: string;
  /** Brand secondary colour */
  secondary: string;
  /** Accent/highlight colour */
  accent: string;
  /**
   * Foreground colour for content sitting ON a `primary`-filled surface — a
   * filled button's label, a brand header's text. It is a *contrast partner* of
   * `primary`, not a mode colour, so it lives beside it rather than in
   * `light`/`dark`.
   *
   * OPTIONAL, AND SAFE TO OMIT. When absent, every emitter DERIVES it from
   * `primary` via `resolveOnBrand` — picking whichever of the light/dark inks
   * scores higher under the WCAG maths in `contrast.ts`. It is no longer
   * defaulted to white: white on a pale brand shipped a 2.14:1 button to
   * production, and "a preset with a pale primary MUST set it explicitly" was
   * exactly the instruction that a preset author cannot be relied on to follow.
   *
   * Set it only to override the derivation with a considered brand ink. An
   * explicit value is honoured as given and MEASURED by the preset contrast
   * guard, so a bad one fails CI rather than shipping.
   */
  onBrand?: string;
  /** Semantic/status colours */
  semantic: SemanticColors;
  /** Light-mode colours */
  light: ModeColors;
  /** Dark-mode colours */
  dark: ModeColors;
  /** Optional typography tokens */
  typography?: Typography;
  /** Optional corner-radius scale */
  radii?: Radii;
  /** Optional elevation scale */
  shadows?: Shadows;
  /**
   * Optional motion scale (durations + easings). Omit to inherit {@link DEFAULT_MOTION};
   * consumers that don't animate ignore it entirely. Back-compat: adding this field
   * changes nothing for existing presets or emitters.
   */
  motion?: Motion;
  /** Optional increased-contrast overrides (`prefers-contrast: more`). */
  contrastMore?: ContrastMoreOverrides;
  /** Branding asset references */
  branding: Branding;
  /** Optional stack-specific token supersets */
  extensions?: TokenExtensions;
}

export interface ModuleColor {
  base: string;
  /** Darkened companion of the same hue that clears WCAG AA (>=4.5:1) as text/icon on white. */
  onWhite: string;
}

export interface ModuleColors {
  /** Payments — cyan. */
  payments: ModuleColor;
  /** Accounting — magenta. */
  accounting: ModuleColor;
  /** CRM — violet. */
  crm: ModuleColor;
}

export interface ModuleSurfaceColors {
  /** Primary dark surface — hero band, dark sections, logo field top (`#0C2240`). */
  surface: string;
  /** Darkest surface — footer/closing band, body-text ink, logo field bottom (`#071526`). */
  deepest: string;
}
