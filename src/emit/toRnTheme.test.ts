import { HARBOR_TOKENS } from '../presets/harbor';
import { EREVNA_TOKENS } from '../presets/erevna';
import { KATALOGOS_TOKENS } from '../presets/katalogos';

import { toRnTheme } from './toRnTheme';

/**
 * The accessible `light.textSecondary` (UX-11). Named so the one field that
 * intentionally diverges from erevna-web's local preset is impossible to skim
 * past in the golden fixture below.
 */
const ACCESSIBLE_TEXT_SECONDARY = '#717171';
/** The pre-UX-11 value: 4.48:1 on #ffffff, 4.18:1 on #f7f7f7 — both under AA. */
const INACCESSIBLE_TEXT_SECONDARY = '#777777';

describe('toRnTheme', () => {
  it('projects the Erevna preset to a DEFAULT_THEME_CONFIG-shaped object, field for field', () => {
    // A GOLDEN fixture: this literal is written out independently of
    // EREVNA_TOKENS, so the deep-equal genuinely exercises every field the
    // emitter copies rather than comparing the source to itself.
    //
    // It is a copy of erevna-web/src/theme/presets/default.ts with ONE
    // deliberate difference — light.textSecondary, see UX-11. Every other field
    // is still byte-for-byte, so adoption remains zero-change apart from the
    // contrast fix. Once erevna-web adopts this preset (or fixes its own local
    // copy), the two are identical again.
    expect(toRnTheme(EREVNA_TOKENS)).toEqual({
      primary: '#005f73',
      secondary: '#94d2bd',
      accent: '#008d5c',
      semantic: { success: '#0a9396', warning: '#ee9b00', error: '#ae2012', info: '#005f73' },
      light: {
        background: '#ffffff',
        surface: '#f7f7f7',
        surfaceElevated: '#ffffff',
        text: '#001219',
        textSecondary: ACCESSIBLE_TEXT_SECONDARY,
        border: '#e6e6e6',
        divider: '#e6e6e6',
      },
      dark: {
        background: '#001219',
        surface: '#052f33',
        surfaceElevated: '#073b40',
        text: '#e9d8a6',
        textSecondary: '#a8a090',
        border: '#053f40',
        divider: '#053f40',
        dangerText: '#f4978e',
      },
      branding: { logoContentId: null, faviconContentId: null, presetId: 'default' },
    });
  });

  it('carries the accessible textSecondary through to BOTH RN presets', () => {
    // The golden fixture above only covers Erevna. This pins the same fix on
    // Katalogos and, by asserting the old value is absent, states the intent as
    // "the failing colour must not come back" rather than merely "the current
    // value is whatever it is" — which retyping the hex alone would have meant.
    for (const preset of [EREVNA_TOKENS, KATALOGOS_TOKENS]) {
      const rn = toRnTheme(preset);
      expect(rn.light.textSecondary).toBe(ACCESSIBLE_TEXT_SECONDARY);
      expect(rn.light.textSecondary).not.toBe(INACCESSIBLE_TEXT_SECONDARY);
    }
  });

  it('does not add a typography key when the preset has none', () => {
    expect(toRnTheme(EREVNA_TOKENS)).not.toHaveProperty('typography');
    expect(toRnTheme(KATALOGOS_TOKENS)).not.toHaveProperty('typography');
  });

  it('drops the radii/shadows/extensions supersets', () => {
    const rn = toRnTheme(HARBOR_TOKENS);
    expect(rn).not.toHaveProperty('radii');
    expect(rn).not.toHaveProperty('shadows');
    expect(rn).not.toHaveProperty('extensions');
  });

  it('includes typography (fontFamily + headingScale) when the preset defines it', () => {
    expect(toRnTheme(HARBOR_TOKENS).typography).toEqual({
      fontFamily: '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      headingScale: 1,
    });
  });
});
