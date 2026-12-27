import { CONTROL_BORDER_SCALE, UI_MAIN_STEP } from './emit/toUiTheme';

/** The theme slices {@link controlBorderOf} reads: the plain border colour and the palette scales. */
export interface ControlBorderTheme {
  colors: { border: string; quietControlBorder?: string };
  palette: Readonly<Record<string, { readonly [UI_MAIN_STEP]?: string } | undefined>>;
}

/** The border of a quiet control: the theme's control-border palette slot, else its `quietControlBorder` colour, else its plain border. */
export function controlBorderOf(theme: ControlBorderTheme): string {
  return theme.palette[CONTROL_BORDER_SCALE]?.[UI_MAIN_STEP] ?? theme.colors.quietControlBorder ?? theme.colors.border;
}
