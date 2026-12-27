/**
 * PERMANENT ACCESSIBILITY GUARD for every packaged preset.
 *
 * Every colour a preset renders as TEXT is measured against every surface it can
 * land on, in BOTH modes, and must clear the WCAG AA floor. This is the
 * invariant that would have caught `textSecondary: '#777777'` (4.18:1 on the
 * card surface) the day it was written instead of in a browser months later —
 * and it caught it in TWO presets that `@dloizides/theme-web`'s own guard does
 * not cover, because those presets bypass theme-web's `DEFAULT_THEME_CONFIG`.
 *
 * The escape hatch is deliberately hostile: a failing colour must be registered
 * in `KNOWN_GAPS` with its measured ratio, and the registry is asserted to be
 * exactly accurate — so a gap cannot be added silently, cannot rot once fixed,
 * and a NEWLY failing colour that nobody registered fails the suite outright.
 *
 * SCOPE — which roles are text, and why. Only roles the shared UI kit actually
 * renders as text or as an essential boundary are asserted. Decorative fills
 * (`primary`/`secondary`/`accent`, and the semantic `success`/`warning`/`info`
 * bases) carry NO contrast requirement; asserting them would turn a compliance
 * guard into a licence to redesign the brand palette. The text roles were
 * confirmed by reading the consumers, not assumed:
 * - `text`, `textSecondary` — body copy and form-field labels.
 * - `semantic.error` — read as TEXT by `@dloizides/ui-forms` Field and
 *   `@dloizides/ui-feedback` ErrorState (it is ALSO a fill in ui-buttons and
 *   ConfirmDialog, which is exactly why it cannot simply be darkened).
 * - `border` — input outlines, WCAG 1.4.11 at 3:1.
 */
import {
  AA_NON_TEXT_RATIO,
  AA_NORMAL_TEXT_RATIO,
  contrastRatio,
  isHexColor,
} from '../contrast';
import { canCarryAccessibleInk, resolveOnBrand } from '../onBrand';
import type { DesignTokens, ModeColors } from '../types';

import { PRESETS } from './index';

const RATIO_PRECISION = 1;
const EXPECTED_KNOWN_GAP_COUNT = 13;
const EXPECTED_NON_HEX_COUNT = 5;

const LIGHT = 'light';
const DARK = 'dark';
type Mode = typeof LIGHT | typeof DARK;

interface ContrastCase {
  /** `<preset>.<mode>.<role>` — the KNOWN_GAPS key. */
  id: string;
  foreground: string;
  /** Every surface this role can be rendered on, worst case included. */
  backgrounds: string[];
  requiredRatio: number;
}

interface KnownGap {
  /** Worst measured ratio across this role's surfaces, at the time of registration. */
  worstRatio: number;
  reason: string;
}

const UNSPLIT_BORDER_REASON =
  'border/divider is one token serving both decorative rules (no contrast requirement) ' +
  'and input outlines (1.4.11, 3:1). Raising it to 3:1 would darken every hairline in ' +
  'every portal. Needs the roles split before the value can move.';

const UNSPLIT_ERROR_REASON =
  'semantic.error is read as TEXT by ui-forms Field and ui-feedback ErrorState, and as a ' +
  'FILL by ui-buttons/ConfirmDialog. One hex cannot satisfy both modes and both uses. ' +
  'Needs a mode-aware text-vs-fill split, which is a design change, not a colour nudge.';

/**
 * Registered, tracked AA failures that a token-value change alone cannot fix.
 *
 * Every entry here shares one root cause: a single token serves BOTH a text role
 * and a decorative/fill role, in BOTH modes, so no single hex satisfies every
 * use. These mirror the gaps already registered in `@dloizides/theme-web` — the
 * presets inherit the same unsplit-token shape, so they inherit the same gaps.
 */
const KNOWN_GAPS: Record<string, KnownGap> = {
  'erevna.light.border': { worstRatio: 1.16, reason: UNSPLIT_BORDER_REASON },
  'erevna.dark.border': { worstRatio: 1.05, reason: UNSPLIT_BORDER_REASON },
  'erevna.dark.semantic.error': { worstRatio: 1.76, reason: UNSPLIT_ERROR_REASON },
  'katalogos.light.border': { worstRatio: 1.16, reason: UNSPLIT_BORDER_REASON },
  'katalogos.dark.border': { worstRatio: 1.05, reason: UNSPLIT_BORDER_REASON },
  'katalogos.dark.semantic.error': { worstRatio: 1.76, reason: UNSPLIT_ERROR_REASON },
  'harbor.dark.semantic.error': { worstRatio: 3.52, reason: UNSPLIT_ERROR_REASON },
  // digitalkin registers ONLY the error gap, not a border gap. Its borders were
  // authored to clear 1.4.11 (3.34:1 light, 3.40:1 dark) because the preset ships
  // before the app has any pixels to regress — the other presets' border gaps are
  // frozen current values, not a licence for new presets to fail the same way.
  'digitalkin.dark.semantic.error': { worstRatio: 2.28, reason: UNSPLIT_ERROR_REASON },
  // nextgame likewise registers ONLY the error gap: both its borders are authored
  // to clear 1.4.11 in both modes, and its error hex is tuned for the light
  // surfaces where the recommendation UI actually reports validation failures.
  'nextgame.dark.semantic.error': { worstRatio: 2.77, reason: UNSPLIT_ERROR_REASON },
  // interviewprep: semantic.error is the LIGHT text red (#b91c1c). The site's dark mode
  // never renders it; its dark error ink is dark.dangerText #f87171 (>= 5.9:1, asserted
  // in interviewprep.test.ts). A registry entry, not a colour change: values are theme.css.
  'interviewprep.dark.semantic.error': { worstRatio: 2.53, reason: UNSPLIT_ERROR_REASON },
  'flier.dark.semantic.error': { worstRatio: 2.24, reason: UNSPLIT_ERROR_REASON },
  'jinx.dark.semantic.error': { worstRatio: 1.91, reason: UNSPLIT_ERROR_REASON },
  'bronze.dark.semantic.error': { worstRatio: 2.33, reason: UNSPLIT_ERROR_REASON },
};

/**
 * Token values that are not hex and therefore have no fixed luminance.
 *
 * Harbor's dark border is a white overlay (`rgba(255,255,255,.09)`) whose effective
 * contrast depends on the backdrop it composites over. Listed explicitly, and
 * asserted by count, so such a value is EXCLUDED on the record rather than
 * silently skipped by a `try`/`catch` somewhere.
 */
const NON_HEX_EXCLUSIONS = [
  'harbor.dark.divider',
  // InterviewPrep's theme.css borders are rgba overlays in both modes (kept verbatim).
  'interviewprep.dark.border',
  'interviewprep.dark.divider',
  'interviewprep.light.border',
  'interviewprep.light.divider',
];

function surfacesOf(colors: ModeColors): string[] {
  return [colors.background, colors.surface, colors.surfaceElevated];
}

function casesForMode(presetName: string, tokens: DesignTokens, mode: Mode): ContrastCase[] {
  const colors = tokens[mode];
  const backgrounds = surfacesOf(colors);
  const prefix = `${presetName}.${mode}`;

  const candidates: ContrastCase[] = [
    { id: `${prefix}.text`, foreground: colors.text, backgrounds, requiredRatio: AA_NORMAL_TEXT_RATIO },
    {
      id: `${prefix}.textSecondary`,
      foreground: colors.textSecondary,
      backgrounds,
      requiredRatio: AA_NORMAL_TEXT_RATIO,
    },
    {
      id: `${prefix}.semantic.error`,
      foreground: tokens.semantic.error,
      backgrounds,
      requiredRatio: AA_NORMAL_TEXT_RATIO,
    },
    {
      id: `${prefix}.border`,
      foreground: colors.border,
      backgrounds,
      requiredRatio: AA_NON_TEXT_RATIO,
    },
  ];

  return candidates.filter(
    (item) => isHexColor(item.foreground) && item.backgrounds.every(isHexColor),
  );
}

function casesFor(presetName: string, tokens: DesignTokens): ContrastCase[] {
  return [
    ...casesForMode(presetName, tokens, LIGHT),
    ...casesForMode(presetName, tokens, DARK),
  ];
}

function worstRatioOf(testCase: ContrastCase): number {
  return Math.min(
    ...testCase.backgrounds.map((background) => contrastRatio(testCase.foreground, background)),
  );
}

const ALL_CASES = Object.entries(PRESETS).flatMap(([name, tokens]) => casesFor(name, tokens));

describe('preset contrast guard', () => {
  it.each(ALL_CASES)(
    '$id meets its WCAG AA floor on every surface it renders on',
    (testCase: ContrastCase) => {
      const worst = worstRatioOf(testCase);
      const gap = KNOWN_GAPS[testCase.id];

      if (gap !== undefined) {
        // Registered gap: assert it is still exactly as bad as documented, so the
        // entry must be deleted the moment it is fixed.
        expect(worst).toBeCloseTo(gap.worstRatio, RATIO_PRECISION);
        return;
      }

      // Asserted as a string, not a number, so the Jest diff NAMES the offending
      // colour and its measured ratio instead of printing a bare
      // "expected >= 4.5" that sends the reader hunting for which token broke.
      const verdict =
        worst >= testCase.requiredRatio
          ? 'PASS'
          : `FAIL ${testCase.foreground} = ${worst.toFixed(2)}:1 (needs ${String(testCase.requiredRatio)}:1)`;
      expect(`${testCase.id}: ${verdict}`).toBe(`${testCase.id}: PASS`);
    },
  );

  it('registers no unexpected accessibility gaps', () => {
    // Locks the escape hatch: adding a gap requires editing this count and the
    // registry together, in a diff a reviewer will see.
    expect(Object.keys(KNOWN_GAPS)).toHaveLength(EXPECTED_KNOWN_GAP_COUNT);
  });

  it('has no stale KNOWN_GAPS entry for a case that no longer exists', () => {
    const caseIds = ALL_CASES.map((testCase) => testCase.id);
    for (const gapId of Object.keys(KNOWN_GAPS)) expect(caseIds).toContain(gapId);
  });

  it('excludes exactly the non-hex token values it claims to', () => {
    // If a preset gains another rgba()/hsl() token, this count breaks and forces
    // an explicit decision instead of the value quietly falling out of scope.
    const nonHex = Object.entries(PRESETS).flatMap(([name, tokens]) =>
      (['border', 'divider'] as const).flatMap((role) =>
        (['light', 'dark'] as Mode[])
          .filter((mode) => !isHexColor(tokens[mode][role]))
          .map((mode) => `${name}.${mode}.${role}`),
      ),
    );
    expect(nonHex.sort()).toEqual(NON_HEX_EXCLUSIONS);
    expect(nonHex).toHaveLength(EXPECTED_NON_HEX_COUNT);
  });

  /**
   * THE BRAND-FILL PAIR — the guard for the defect that shipped white on
   * `#38bdf8` (2.14:1) to a production primary button.
   *
   * Scope note, deliberately narrower than "every brand token". `primary` is the
   * only brand colour the shared kit renders TEXT ON: ui-buttons' primary
   * variant, ui-forms' ChipSelector, and an app's UserChip avatar all paint a
   * label on a `palette.primary` fill. `accent` is read as a text COLOUR
   * (an app CoverageScreen, ui-nav Topbar) and never as a text-bearing fill, so
   * asserting an on-accent pair would force a redesign of two live portals'
   * brand green for a pair nothing renders — the same over-reach the SCOPE note
   * at the top of this file rules out for decorative fills.
   *
   * Measured for the record: `accent: #008d5c` (erevna, katalogos) peaks at
   * 4.47:1 against its best ink and can carry NO AA foreground. That is a
   * fill-side finding, tracked below rather than silently asserted away, and it
   * becomes a real failure the moment anything paints text on that fill.
   */
  it('derives an AA-passing on-brand ink for every preset primary', () => {
    for (const [name, tokens] of Object.entries(PRESETS)) {
      const ink = resolveOnBrand(tokens.primary, tokens.onBrand);
      const ratio = contrastRatio(ink, tokens.primary);
      const verdict =
        ratio >= AA_NORMAL_TEXT_RATIO
          ? 'PASS'
          : `FAIL ${ink} on ${tokens.primary} = ${ratio.toFixed(2)}:1 (needs ${String(AA_NORMAL_TEXT_RATIO)}:1)`;
      expect(`${name}.onBrand: ${verdict}`).toBe(`${name}.onBrand: PASS`);
    }
  });

  it('measures an EXPLICIT onBrand rather than trusting it', () => {
    // digitalkin is the only preset that declares one. The derivation honours an
    // explicit value, so this is the assertion that stops a hand-written ink
    // from shipping unmeasured — the exact failure mode of the five hand-patched
    // copies this token replaces.
    const declared = Object.entries(PRESETS).filter(([, tokens]) => tokens.onBrand !== undefined);
    expect(declared.length).toBeGreaterThan(0);
    for (const [name, tokens] of declared) {
      const ratio = contrastRatio(String(tokens.onBrand), tokens.primary);
      expect(`${name}: ${ratio >= AA_NORMAL_TEXT_RATIO ? 'PASS' : ratio.toFixed(2)}`).toBe(
        `${name}: PASS`,
      );
    }
  });

  it('records which preset brand fills can carry no accessible ink at all', () => {
    // A fill in the mid-luminance band fails against BOTH inks — not fixable by
    // choosing a better foreground. Pinned so such a colour cannot enter the
    // `primary` slot unnoticed, and so the known `accent` case is on the record.
    const unrescuable = Object.entries(PRESETS).flatMap(([name, tokens]) =>
      (['primary', 'accent'] as const)
        .filter((role) => !canCarryAccessibleInk(tokens[role]))
        .map((role) => `${name}.${role}`),
    );
    expect(unrescuable.sort()).toEqual(['erevna.accent', 'katalogos.accent']);
  });

  it('keeps textSecondary above the AA floor on the worst light surface of every preset', () => {
    // The specific regression this guard was written for (UX-11). Pinned
    // explicitly so the intent survives any refactor of the table above.
    for (const [name, tokens] of Object.entries(PRESETS)) {
      const worst = Math.min(
        ...surfacesOf(tokens.light).map((surface) =>
          contrastRatio(tokens.light.textSecondary, surface),
        ),
      );
      expect(`${name}: ${worst >= AA_NORMAL_TEXT_RATIO ? 'PASS' : worst.toFixed(2)}`).toBe(
        `${name}: PASS`,
      );
    }
  });
});
