import { toUiTheme, UI_TINT_STEP, UI_MAIN_STEP, UI_DEEP_STEP } from './toUiTheme';
import { HARBOR_TOKENS, EREVNA_TOKENS } from '../presets';
import type { DesignTokens } from '../types';

/** A token set exercising every optional slot the lossless carrier must survive. */
const FULL: DesignTokens = {
  primary: '#0e7490',
  secondary: '#155e63',
  accent: '#d97706',
  onBrand: '#ffffff',
  semantic: {
    success: '#15803d',
    warning: '#b45309',
    error: '#b91c1c',
    info: '#0e7490',
    successBg: '#dcfce7',
    warningBg: '#fef3c7',
    errorBg: '#fee2e2',
    infoBg: '#e0f2fe',
  },
  light: {
    background: '#f6f8fb',
    surface: '#ffffff',
    surfaceElevated: '#ffffff',
    surfaceMuted: '#eef2f7',
    text: '#0f172a',
    textSecondary: '#5b6b83',
    border: '#dbe3ec',
    divider: '#dbe3ec',
  },
  dark: {
    background: '#0b1220',
    surface: '#111a2c',
    surfaceElevated: '#16203a',
    surfaceMuted: '#0f1829',
    text: '#e8edf6',
    textSecondary: '#95a3bb',
    border: '#1f2a40',
    divider: '#1f2a40',
  },
  branding: { logoContentId: null, faviconContentId: null, presetId: 'full' },
};

describe('toUiTheme', () => {
  it('with the Harbor preset, carries the control border into its palette slot per mode', () => {
    const light = toUiTheme(HARBOR_TOKENS);

    const dark = toUiTheme(HARBOR_TOKENS, 'dark');

    expect(light.palette.controlBorder[UI_MAIN_STEP]).toBe('#e1e5ec');
    expect(dark.palette.controlBorder[UI_MAIN_STEP]).toBe(HARBOR_TOKENS.dark.border);
  });

  it('with a preset that declares no control border, falls back to the mode border', () => {
    const theme = toUiTheme(EREVNA_TOKENS);

    expect(theme.palette.controlBorder[UI_MAIN_STEP]).toBe(EREVNA_TOKENS.light.border);
  });

  it('carries every optional token into an addressable slot', () => {
    const theme = toUiTheme(FULL);

    expect(theme.palette.onBrand[UI_MAIN_STEP]).toBe('#ffffff');
    expect(theme.palette.surfaceMuted[UI_MAIN_STEP]).toBe('#eef2f7');
    expect(theme.semantic.success[UI_TINT_STEP]).toBe('#dcfce7');
    expect(theme.semantic.warning[UI_TINT_STEP]).toBe('#fef3c7');
    expect(theme.semantic.error[UI_TINT_STEP]).toBe('#fee2e2');
    expect(theme.semantic.info[UI_TINT_STEP]).toBe('#e0f2fe');
  });

  it('keeps the deep brand step distinct from the primary — no collapse to one value', () => {
    const theme = toUiTheme(FULL);

    expect(theme.palette.primary[UI_MAIN_STEP]).toBe('#0e7490');
    expect(theme.palette.secondary[UI_MAIN_STEP]).toBe('#155e63');
    expect(theme.palette.secondary[UI_MAIN_STEP]).not.toBe(theme.palette.primary[UI_MAIN_STEP]);
    expect(theme.semantic.error[UI_TINT_STEP]).not.toBe(theme.semantic.error[UI_MAIN_STEP]);
  });

  it('projects the flat colour fields the kit reads from the requested mode', () => {
    expect(toUiTheme(FULL).colors).toEqual({
      background: '#f6f8fb',
      surface: '#ffffff',
      surfaceElevated: '#ffffff',
      text: '#0f172a',
      textSecondary: '#5b6b83',
      border: '#dbe3ec',
    });
    expect(toUiTheme(FULL, 'dark').colors.background).toBe('#0b1220');
    expect(toUiTheme(FULL, 'dark').palette.surfaceMuted[UI_MAIN_STEP]).toBe('#0f1829');
  });

  it('defaults the optional slots for a preset that predates them', () => {
    const theme = toUiTheme(EREVNA_TOKENS);

    expect(theme.palette.onBrand[UI_MAIN_STEP]).toBe('#ffffff');
    expect(theme.palette.surfaceMuted[UI_MAIN_STEP]).toBe(EREVNA_TOKENS.light.surface);
    expect(theme.semantic.error[UI_TINT_STEP]).toBe(theme.semantic.error[UI_MAIN_STEP]);
  });

  it('makes every step of every scale addressable', () => {
    const theme = toUiTheme(FULL);
    const scales = [
      ...Object.values(theme.palette),
      ...Object.values(theme.semantic),
    ];

    for (const scale of scales) {
      expect(typeof scale[UI_TINT_STEP]).toBe('string');
      expect(typeof scale[UI_MAIN_STEP]).toBe('string');
      expect(typeof scale[UI_DEEP_STEP]).toBe('string');
    }
  });
});
