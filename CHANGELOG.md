# Changelog

## 1.40.0

- New `CHIP_SIZE` / `CHIP_HEIGHT_PX` / `chipPaddingVertical(bordered)`: the one chip box (23 px high, 12 px text on a 17 px line, 10 px side padding, fully round, 1 px border) for every chip, pill and badge.
- Chip height changes to 23 px / 12 px text (CHIP-TOKEN-1): sight each app after its bump.

## 1.39.0

- Neutral preset names (breaking): `HARBOR_TOKENS`, `HARBOR_CSS_VAR_NAMES`, `BRONZE_TOKENS`, `BRONZE_APP_TOKENS`, `BRONZE_CSS_VAR_NAMES`, `BRONZE_CSS_VARS`, `MODULE_COLORS`, `MODULE_SURFACE_COLORS` and the `ModuleColor` type; `PRESETS` keys and preset ids `harbor`, `bronze`, `bronze-app`. Values and CSS variable names are unchanged.
- The types of the module colours and of their dark grounds are now `ModuleColors` and `ModuleSurfaceColors`. Their values, and every other token, are unchanged.
- Shorter comments, README and older changelog entries.

## 1.38.0

- `Radii` takes optional corners for the shared parts: `card`, `panel`, `row`, `control`, `badge`. A preset that names none leaves every part its own corner. `Typography.textFont` (optional) is the font of all shared text.
- New `BRONZE_APP_TOKENS`: the bronze preset for a working app, with a grey page `#EEF1F5`, lines `#DDE3EB`, text `#14243C`, a navy main action, round corners and Hanken Grotesk. `BRONZE_TOKENS` and its CSS variables are unchanged. It is not in the `PRESETS` map.
- `controlBorderOf` reads the new optional `colors.quietControlBorder` when the palette has no `controlBorder` slot. A theme without it draws the same border as before, also when it names `controlBorder`. `BRONZE_APP_TOKENS` sets it.

## 1.36.0

- Bronze preset, light status roles: `light.successText` `#24613F` on `light.successFill` `#E3F0E8`, `light.dangerText` `#B3261E` on `light.dangerFill` `#F8E4DD`, emitted as `--mc-success-text`, `--mc-success-fill`, `--mc-danger-text`, `--mc-danger-fill`. Every text pair clears 4.5:1. The dark roles are unchanged; a dark bar over a light page takes its colours from them.
- `ModeColors.successFill` (optional), the fill behind `successText`, with the `lightSuccessFill` / `darkSuccessFill` variable names. The status roles now live in `src/statusRoleColors.ts`.
- Bronze preset gains the brand `typography`, `radii`, `shadows` and `motion`.

## 1.27.0

- `chartBarInk(scale, track)` and `CHART_INK_STEPS`: a chart bar takes the first brand step (500 first) that clears 3:1 on its track, so bars are brand-coloured and never near-black (MODC-1 G20-*-D).


## 1.25.0

- Harbor preset: `extensions.brand.selected` `#0e5a7e`, the active-section colour of the approved MODC-1 "Module C unified console" picks. `BrandExtras.selected` is optional; `HARBOR_CSS_VAR_NAMES.brandSelected` emits it as `--sel` in the Harbor `:root`. `BrandExtras` now lives in `src/brandExtras.ts` (re-exported from `types.ts`).

## 1.24.0

- Selida dark preset (SELIDA-REDESIGN-1 D-REDESIGN-4 "Dark sign-in colours", frame B "Black page, lit fields"): field well `surfaceMuted` `#151b1a`, error fill `dangerFill` `#2a120e`, placeholder `textTertiary` `#8a9491`; `dangerText` `#f0a597` -> `#f4b3a7` and hairline `divider` `#2a3133` -> `#252c2b` to match the approved frame. Tests pin the well and fill and check AA for error text on the fill and text / placeholder on the well.

## 1.22.0

- Harbor preset: semantic text tokens `successText` `#087453`, `warningText` `#8f5106`, `errorText` `#b3261e` on `SemanticColors`, with their tints `successBg` `#eaf2ef`, `warningBg` `#f3f0eb`, `errorBg` `#f5f0f0` (MODC-1 "Module C unified console", D-MC-626 "Applicant detail at 1280"). Status text on a tint clears 4.5:1 (5.08 / 5.52 / 5.79; the 500 fills measured 3.05 / 3.63 / 4.37). HARBOR_CSS_VAR_NAMES maps none of them, so ui.css output is unchanged. `SemanticColors` now lives in `src/semanticColors.ts` (re-exported from `types.ts`).
## 1.20.0

- New `BRONZE_TOKENS` preset (for a read-and-book company site): paper `#FFFFFF` / cream `#F4EFE1` light roles, navy field `#0F1B2D` / raised `#18263B` / emph `#22324A` dark roles, bronze `#8A6012` primary, gold `#E8C36A` dark brand fill. `BRONZE_CSS_VAR_NAMES` gives light and dark roles distinct `--mc-*` names so paper and field bands share one page; `BRONZE_CSS_VARS` is the emitted `:root` CSS. Hairlines `#C3CCD8` / `#3A4A62` sit in `divider`; `border` uses `#4A5B73` / `#8C9AAE` to clear 3:1. Registered in `PRESETS` as `bronze`; its dark `semantic.error` joins the known unsplit-error gaps (2.33:1).

## 1.19.0

- New `JINX_TOKENS` preset (BEAD-1 "Bead pattern app: requirements gathering", palette B ColorChecker, round 3): light page `#FFFFFF`, plate `#C8C8C8` in `surfaceMuted`; dark page `#343434`, plate `#5A5A5A`. Registered in `PRESETS` as `jinx`. The palette defines no status or accent roles: `semantic` and `dark.dangerText` reuse existing fleet values and `accent` is the quiet-text grey `#555555`; its dark `semantic.error` joins the known unsplit-error gaps (1.91:1).

## 1.18.0

- Dark error text for every preset that lacked one (FLIER-2 "Flier Studio follow-ups" AC-35): `dark.dangerText` on flier `#e8826f` (5.47:1 on `#2c2824`), harbor `#f08a85`, erevna and katalogos `#f4978e`, digitalkin `#F2B8B5`; each reaches 4.5:1 on every dark surface (new fleet test). `DEFAULT_CSS_VAR_NAMES` maps `darkDangerText` to `--error`, so the dark block overrides the light-tuned `--error`. `semantic.error` is unchanged.

## 1.16.0

- New `FLIER_TOKENS` preset (FLIER-1 "Flier Studio" D7 "App palette: P-A Ink"): light Ink palette, Night dark palette with `brandFill`/`onBrandFill`, a `focusRing` per mode (8.95:1 light, 10.81:1 dark), borders clearing 3:1, text and secondary text at AA on every surface. Registered in `PRESETS` as `flier`; its dark `semantic.error` joins the known unsplit-error gaps (2.24:1).

## 1.14.0

- One fleet focus ring (FOCUS-RING-1 "One focus ring across the shared kit"): `FOCUS_RING` (2 px solid, 2 px offset), `resolveFocusRingColor` (the mode's `focusRing` token, else the first of primary / a lighter brand step / text reaching 3:1 on the ground), `focusRingOutline` and `isFocusVisible` (keyboard focus only). Consumed by ui-buttons, ui-forms and ui-payments.

## 1.13.1

- `prepublishOnly` now runs `jest --coverage`, so the 100% coverage threshold blocks a publish (DT-COV-1 "design-tokens coverage threshold failing"). `contrast.ts` shorthand-hex expansion rewritten without unreachable fallbacks; output unchanged.

## 1.13.0

- New overlay stacking scale `Z_INDEX` (`base` 0 < `sticky` 2 < `raised` 30 < `drawer` 50 < `palette` 60 < `dropdown` 1000 < `modal` 9999 < `popover` 10000 < `toast` 10100 < `blocking` 100000), plus `Z_INDEX_ORDER`, `RN_WEB_MODAL_Z_INDEX` and type `ZIndexLayer`. `modal` is react-native-web's fixed Modal layer; body-portalled menus use `popover` so they paint above an open Modal (UI-ZINDEX-SCALE-1 "Shared overlay z-index scale").

## 1.12.0

- New `INTERVIEWPREP_TOKENS` preset + `INTERVIEWPREP_CSS_VAR_NAMES`, seeded from InterviewPrep theme.css (REDESIGN-IP-1 Q-TOKENS "New interviewprep preset").
- `toCssVars` `lightSelector` option: dark-first output (dark in `:root`, light in the given selector). Light-first output is byte-identical.
- `CssVarNames` gains per-mode names for the optional `ModeColors` fields (textTertiary, focusRing, brandFill, onBrandFill, successText, dangerText, dangerFill).

## 1.11.0

**Optional mode extras, increased-contrast overrides, motion springs, and the D1 "Living Room" `nextgame` preset.**

Additive types: no existing field changes and no emitter reads the new ones, so other presets
and consumers are byte-identical.

- `ModeColors` gains optional `textTertiary`, `focusRing`, `brandFill`, `onBrandFill`,
  `successText`, `dangerText`, `dangerFill`.
- `DesignTokens.contrastMore?: ContrastMoreOverrides` — per-mode `Partial<ModeColors>` plus
  `focusRingWidth`, applied under `prefers-contrast: more`.
- `Motion.springs?: MotionSprings` (`focus` / `settle` / `press`, each `{ stiffness, damping }`).
  `DEFAULT_MOTION` is unchanged.
- New exported types: `MotionSpring`, `MotionSprings`, `ContrastMoreOverrides`.
- `NEXTGAME_TOKENS` rebuilt for the dark console dashboard (sole consumer: nextgame-web):
  graphite dark grounds (`#0A0D12` / `#121720` / `#1A212C`), amber `#FFD37A` brand fill with
  `#1A1204` ink, white focus ring, dark-tuned success and danger text, contrast-more tiers,
  Barlow type, spec §6 durations (160/240/320ms) and easings, springs. The light-surface
  amber/teal/magenta triad is kept for OG images and email. `monoFamily` is dropped and
  `headingScale` is now 1.

## 1.10.0

**New `nextgame` preset — the NextGame game-recommendation app.**

Additive. No existing preset, emitter or exported type changes.

- `NEXTGAME_TOKENS` + the `nextgame` slug in `PRESETS`.
- Signal amber `#FF8C1A` / deep teal `#0E7C86` / arcade magenta `#F5008B` on warm grounds.
  The app renders PlayStation, Xbox and Nintendo cards side by side, so blue, green and red
  are all unavailable as a brand primary: a platform badge must never read as chrome. No hue
  in the triad sits within 60 degrees of a console brand colour.
- Both borders are authored to clear WCAG 1.4.11 (3:1) in both modes rather than inheriting
  the older presets' registered gaps. It registers only the usual dark-mode
  `semantic.error` gap (2.77:1) — one hex cannot serve error-as-text in both modes.

## 1.7.0

**New `Motion` token group (durations + easings) — additive, optional, non-breaking.**

Adds the first motion tokens to the package. The kit was almost entirely static and every
animating component (ui-feedback ToastHost/PageSkeleton, ui-layout Accordion) re-declared its own
durations/curves inline. This introduces a single shared source that `@dloizides/ui-motion` reads
to build its RN `Easing.bezier(...)` map, and that web/CSS consumers can read directly.

Fully back-compat: `motion` is OPTIONAL on `DesignTokens`, no preset declares it, and no emitter
reads it — existing consumers are byte-identical.

### New

- `DEFAULT_MOTION` constant — the app-agnostic motion scale (motion is uniform across portals, so
  there is ONE default rather than one per preset):
  - `durations` (ms, numbers): `instant 0`, `fast 140`, `base 200`, `slow 300`. `instant` (0) is
    the reduced-motion collapse target.
  - `easings` (Material-like), each carrying BOTH a web `css` `cubic-bezier(...)` string AND the
    `bezier` `[x1,y1,x2,y2]` control points for RN `Easing.bezier(...)`, so web and native animate
    on the same curve: `standard [0.2,0,0,1]`, `decelerate [0,0,0,1]`, `accelerate [0.3,0,1,1]`.
- Types: `Motion`, `MotionDurations`, `MotionEasing`, `MotionEasings`.
- `DesignTokens.motion?` — optional field so a preset MAY override the default motion scale.

## 1.6.0

**Module colours re-tuned, dark module grounds added; additive for every other app.**

- The three module colours take their final `base` values, and each `onWhite` companion is recomputed to clear 4.5:1 on white.
- New dark grounds for the module colours: `surface` `#0C2240` and `deepest` `#071526`, with their type.

## 1.5.0

**Per-module colours; additive.**

- One colour for each of three product modules (payments, accounting, crm): `base` is a fill, `onWhite` is the companion for text and icons on white (at least 4.5:1). With their types.

## 1.4.0

**The on-brand foreground is now DERIVED, not defaulted to white.**

This package already shipped the WCAG maths (`contrast.ts`) and an optional `onBrand`
slot — and a live AA failure shipped anyway: **white on `#38bdf8` at 2.14:1** on a
production primary button. The slot was optional *with a white default*, so the safe
path required opting in and the default was the failing one. An optional safety feature
with an unsafe default is not a safety feature; it is a trap that reads as protection in
review. The same pair was then hand-patched five separate times across the codebase, one
of them inside a verification EMAIL where CSS cannot be patched after sending.

### New

- `resolveOnBrand(background, explicit?)` — returns the higher-contrast of a light ink
  (`#ffffff`) and a dark ink (`#03121f`) for the given brand colour. An explicit value is
  honoured as given; a non-hex background (no fixed luminance) falls back to light ink as
  a documented last resort rather than as the unexamined default for everything.
- `onBrandRatio(background, explicit?)` — the measured ratio, or `null` when unmeasurable.
  Returns the NUMBER, so a consumer can assert the pair instead of assuming it.
- `canCarryAccessibleInk(background)` — false for a mid-luminance fill that fails against
  BOTH inks. Distinguishes "we picked the wrong ink" from "no ink works" — different bugs
  with different owners.
- `ON_BRAND_LIGHT_INK`, `ON_BRAND_DARK_INK`.

Exported from the package root so a consumer that accepts a brand colour at RUNTIME (a
per-tenant branding endpoint) derives its foreground with the same maths that guards the
shipped presets. The runtime path is how an AA failure re-enters a codebase whose static
presets all pass.

### Changed (behaviour)

All three emitters now derive the on-brand ink instead of skipping or whitening it:

- `toUiTheme` — `palette.onBrand` was `tokens.onBrand ?? '#ffffff'`, now
  `resolveOnBrand(tokens.primary, tokens.onBrand)`.
- `toCssVars` — `--on-brand` was emitted only when the preset declared `onBrand`. It is
  now always emitted (when the name map asks for it): a MISSING custom property sends the
  stylesheet to its own hardcoded fallback, which is how white-on-pale-brand shipped.
- `toTailwindPreset` — `colors['on-brand']` is likewise always emitted, and its type
  changed from `string | undefined` to `string`.

**No shipped preset's emitted value changes.** All four presets have a `primary` that
white genuinely wins on (harbor `#4f46e5` 6.29:1, erevna/katalogos `#005f73` 7.28:1,
digitalkin `#007E4A` 5.14:1 explicit), so the derivation returns exactly what they emitted
before. The change is visible only to a consumer with a PALE brand — which is the defect.

`onBrand` remains OPTIONAL. Making it required would be a compile break for every consumer
on a published, adopted interface, and it would push the decision back onto exactly the
caller who already got it wrong five times. Derivation fixes the DEFAULT, which is where
the defect actually lives.

### Guards

- `presets.contrast.test.ts` now asserts every preset's `primary`/derived-ink pair clears
  4.5:1, MEASURES any explicit `onBrand` rather than trusting it, and records on the
  record which brand fills can carry no accessible ink at all.
- `toCssVars` / `toTailwindPreset` had **zero** `onBrand` coverage — they emitted it
  blind. Both now assert the derived value, including the pale-brand case.
- 144 tests (was 140 + 4 new files/cases; `onBrand.test.ts` pins every ratio as a measured
  number so a change to the derivation cannot quietly re-tune what "accessible" means).

### Known finding (not fixed here)

`accent: #008d5c` (erevna, katalogos) peaks at **4.47:1** against its best ink and can
carry NO AA foreground. Nothing in the fleet paints text on an accent fill today — it is
read as a text *colour*, never a text-bearing fill — so this is recorded and asserted as a
known state rather than silently fixed by redesigning two live portals' brand green. It
becomes a real failure the moment anything paints text on that fill.

All notable changes to `@dloizides/design-tokens` are documented here.

## [1.3.0]

### Added

- **`DIGITALKIN_TOKENS`** — the Digital Kin brand preset (green `#007E4A`, yellow `#FFAB00`,
  Geologica as the sole text family). Registered in `PRESETS` under `digitalkin` and
  re-exported from the package root.

Purely additive: the other 20 exports are byte-identical to 1.2.0, and all four emitters
produce identical output for `harbor` / `erevna` / `katalogos`. `PRESETS` gains one key and
loses none. Verified by diffing this build against the published 1.2.0 tarball.

### Notes

- The Digital Kin accent (`#FFAB00`) is a HIGHLIGHT colour: white on it measures **1.90:1**,
  so it carries stars, focus rings and ornaments with dark ink on top (**9.81:1**) — never a
  white-on-yellow button. Both halves are asserted by `digitalkin.test.ts`.
- DynaPuff is deliberately absent from the token set. It has **no Greek glyphs**, and browser
  font fallback is per-glyph, so a mixed Greek/Latin heading would render in two typefaces at
  once. It lives only inside the wordmark SVG as vector paths.
- Unlike the other three presets, `digitalkin`'s **borders meet WCAG 1.4.11** (3.34:1 light,
  3.40:1 dark) rather than inheriting the registered `*.border` gaps. Those gaps are frozen
  current values of live portals; this preset ships before it has pixels to regress, so it
  takes the compliant value.
- One registered gap: **`digitalkin.dark.semantic.error`** (2.28:1). `semantic.error` is a
  single token rendered as text in both modes, and AA on white caps its luminance at 0.183
  while AA on the raised dark surface demands ≥0.267 — mutually exclusive. Fixing it needs a
  mode-aware split of `SemanticColors` affecting all four presets, not a colour nudge.

## [1.2.0]

### Added

`DesignTokens` was a **lossy carrier**. Two RN-web apps (ichnos, kefi) discovered this
independently and wrote the *same* private workaround: the shape had no slot for the muted
inset surface, the on-brand foreground, or the three status background tints, so each app
smuggled those five values into free slots of the broadcast theme via a hand-rolled overlay.
Two independent uses of one workaround is the trigger to extract it. These are now
first-class slots, and the overlay is a shipped emitter.

- **`ModeColors.surfaceMuted?`** — the subtle inset surface (table header rows, chips, wells).
  Distinct from `surface` (cards) and `surfaceElevated` (modals): it recedes rather than lifts.
- **`DesignTokens.onBrand?`** — the foreground for content sitting ON a `primary`-filled
  surface. It is a *contrast partner* of `primary`, not a mode colour, so it lives beside it.
- **`SemanticColors.successBg?` / `warningBg?` / `errorBg?` / `infoBg?`** — the soft fill a
  status badge, banner or row-highlight paints behind text of the base colour. A tint is NOT
  derivable from its base (it is hand-picked for contrast), so it needs its own slot; without
  one a status surface could not be themed at all.
- **`toUiTheme(tokens, mode?)`** — a fourth emitter: the shared RN UI kit's `UiTheme` (what
  `@dloizides/ui-feedback`'s `UiProvider` broadcasts). It is **lossless** — every token the
  shape can express lands in an addressable slot (`palette.onBrand`, `palette.surfaceMuted`,
  each status tint at the `100` step), so an app can round-trip its entire palette back out
  of the live provider instead of keeping a parallel static copy that can never follow a
  dark-mode toggle or a per-tenant brand. The theme type is declared **structurally** here,
  exactly as `RnThemeConfig` declares the `TenantThemeConfig` shape, so the package keeps its
  zero-dependency / zero-peer guarantee and takes no dependency on the kit it feeds.
- **`UI_TINT_STEP` / `UI_MAIN_STEP` / `UI_DEEP_STEP`** — the step names, exported so a consumer
  addresses a scale by name rather than by a magic `'500'`.
- CSS-variable names (`--on-brand`, `--surface-muted`, `--success-bg`, …) and Tailwind colour
  keys (`on-brand`, `surface-muted`, `success-bg`, …) for the new tokens.

### Fixed

- **Scale collapse.** The naive `value => ({ '100': v, '500': v, '700': v })` projection that
  both apps used writes ONE value into every step, silently discarding the deeper brand step
  and every status tint — a theme built that way cannot reproduce the palette it came from.
  `toUiTheme` emits `secondary` as its own scale and each status tint at the `100` step, so
  the values survive. The package's own emitters (`toCssVars`, `toRnTheme`,
  `toTailwindPreset`) were checked and carry no equivalent collapse.

### Compatibility

Entirely additive. Every new token is optional and every new emitted key appears **only** when
a preset declares the token, so `HARBOR_TOKENS`, `EREVNA_TOKENS` and `KATALOGOS_TOKENS` emit
byte-identical CSS, RN-theme and Tailwind output — verified by the pre-existing emitter test
suites passing unmodified.

## [1.1.0]

### Fixed

- **WCAG AA contrast (UX-11)**: `light.textSecondary` in `EREVNA_TOKENS` and `KATALOGOS_TOKENS`
  was `#777777`, which measures **4.48:1 on `#ffffff` and 4.18:1 on the `#f7f7f7` card surface** —
  both under the AA 4.5:1 floor for normal text, and form-field labels render in this colour.
  Now `#717171` (**4.88:1** and **4.56:1** against those same two surfaces, verified against each
  preset's ACTUAL surfaces rather than assumed from another package's).
  `HARBOR_TOKENS` was already compliant (`#4a5567`, worst case 6.97:1) and is unchanged.

  This is the same defect `@dloizides/theme-web@1.2.0` fixed in its `DEFAULT_THEME_CONFIG`, but
  that fix does NOT reach these presets — apps resolving colours through a preset bypass
  theme-web's defaults entirely. The bad value survived here independently.

### Added

- **`src/contrast.ts`** — a correct WCAG 2.1 contrast implementation (sRGB gamma linearization +
  ITU-R BT.709 weighting; NOT a naive channel average, which mis-scores exactly the mid-greys that
  matter). Deliberately a COPY of theme-web's, not an import: this package ships **zero
  dependencies and zero peers** by design, and depending on a React theming package for pure
  arithmetic would invert the layering (theme-web already depends on this package).
  Exported (`contrastRatio`, `relativeLuminance`, `meetsContrast`, `isHexColor`, and the
  `AA_*_RATIO` thresholds) so consumers that let users override tokens at runtime can validate
  those overrides with the same maths that guards the shipped presets.
- **`src/contrast.test.ts`** — pins the calculator against external reference pairs
  (`#767676`/white = 4.54:1, `#777777`/white = 4.48:1, black/white = 21:1, and `#808080`'s true
  luminance of 0.2159 vs a channel-average's 0.502) so the guard cannot silently be wrong.
- **`src/presets/presets.contrast.test.ts`** — a permanent guard measuring every text-role colour
  in EVERY preset against every surface it renders on, in BOTH modes. Failures must be registered
  in `KNOWN_GAPS` with their exact measured ratio, and the registry is asserted to be exactly
  accurate — so a gap cannot be added silently, a stale entry fails once the colour is fixed, and
  a newly failing colour nobody registered fails the suite outright. Non-hex token values (Harbor's
  `rgba()` dark border, which has no fixed luminance) are excluded by an asserted explicit list
  rather than silently skipped.

### Notes

- Only TEXT and essential-boundary roles are asserted. Decorative fills (`primary`/`secondary`/
  `accent`, and the `success`/`warning`/`info` semantic bases) carry no contrast requirement;
  asserting them would turn a compliance guard into a brand redesign.
- 8 pre-existing gaps are registered, all one root cause: a single token serving both a text role
  and a fill/decorative role across both modes (`border`/`divider`, `semantic.error`). These need
  the roles split before any value can move — a design change, not a colour nudge. They mirror the
  gaps already registered in `@dloizides/theme-web`.

## [1.0.0]

### Added

- Initial release (task #78) — the cross-stack design-token source.
  - **Token shape** (`DesignTokens`) whose core fields mirror `@dloizides/tenant-theme-web`'s
    `TenantThemeConfig` (`primary`/`secondary`/`accent`/`semantic`/`light`/`dark`/`typography`/
    `branding`), plus optional `radii`/`shadows`/`extensions` supersets for richer stacks.
  - **Three emitters from one source**: `toCssVars` (CSS custom properties for vanilla-JS),
    `toRnTheme` (a `TenantThemeConfig`-compatible object for RN-web), `toTailwindPreset` (a Tailwind
    preset for the DOM-React ThemeStudio).
  - **Per-app presets** seeded byte-for-byte from current values: `EREVNA_TOKENS`,
    `KATALOGOS_TOKENS` (from each RN app's `default` theme preset), and `HARBOR_TOKENS` (from the Harbor
    console's `wwwroot/shared/ui.css` `:root`). Plus the `PRESETS` map.
  - **The cross-stack naming contract (#78b)**: `DEFAULT_CSS_VAR_NAMES` (canonical kebab names) and
    `HARBOR_CSS_VAR_NAMES` (the Harbor console's existing `ui.css` variable names), documented in the
    README with the full name-mapping table and the open naming decisions.
  - Behaviour-preserving by design: runtime tests assert `toRnTheme(EREVNA_TOKENS)` deep-equals the
    app's current `DEFAULT_THEME_CONFIG` and `toCssVars(HARBOR_TOKENS, HARBOR_CSS_VAR_NAMES)` reproduces
    `ui.css`'s `:root` verbatim. Zero visual change on adoption.
- Values only — no components (those live in `@dloizides/ui-layout`/`ui-forms`/`ui-feedback`/
  `ui-icons`/`ui-tables`). Zero runtime dependencies.
