import { AA_NON_TEXT_RATIO, contrastRatio, isHexColor } from './contrast';
import type { ColorStepScale } from './readableScaleInk';

/** Brand scale steps a chart bar tries, main first, so a bar stays brand-coloured instead of near-black. */
export const CHART_INK_STEPS: readonly string[] = ['500', '600', '700', '400', '300', '800'];

/** The first ordered scale step that clears 3:1 (non-text) on the track; else the highest-contrast defined step; '' with none. */
export function chartBarInk(scale: ColorStepScale, track: string): string {
  const inks = CHART_INK_STEPS.map((step) => scale[step]).filter((ink): ink is string => ink !== undefined && isHexColor(ink));
  if (!isHexColor(track)) {return inks[0] ?? '';}
  const passing = inks.find((ink) => contrastRatio(ink, track) >= AA_NON_TEXT_RATIO);
  if (passing !== undefined) {return passing;}
  return inks.reduce((top, ink) => (contrastRatio(ink, track) > contrastRatio(top, track) ? ink : top), inks[0] ?? '');
}
