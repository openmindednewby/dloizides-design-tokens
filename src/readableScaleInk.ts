import { AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor, relativeLuminance } from './contrast';

/** A colour scale keyed by step ('50'…'900'); a theme only guarantees some steps. */
export type ColorStepScale = Readonly<Record<string, string | undefined>>;

const DARK_GROUND_LUMINANCE = 0.179;

function definedSteps(scale: ColorStepScale, steps: readonly string[]): string[] {
  return steps.map((step) => scale[step]).filter((ink): ink is string => ink !== undefined);
}

function highestContrast(inks: string[], ground: string): string | undefined {
  return inks.reduce<string | undefined>(
    (top, ink) => (top === undefined || contrastRatio(ink, ground) > contrastRatio(top, ground) ? ink : top),
    undefined,
  );
}

/** The first scale step that clears 4.5:1 on the ground (light or dark step order), else the highest-contrast one. */
export function readableScaleInk(
  scale: ColorStepScale,
  ground: string,
  lightSteps: readonly string[],
  darkSteps: readonly string[],
): string {
  const lightInks = definedSteps(scale, lightSteps);
  const fallback = lightInks[0] ?? scale['500'] ?? '';
  if (!isHexColor(ground)) {
    return fallback;
  }
  const isDarkGround = relativeLuminance(ground) < DARK_GROUND_LUMINANCE;
  const inks = (isDarkGround ? definedSteps(scale, darkSteps) : lightInks).filter(isHexColor);
  const passing = inks.find((ink) => contrastRatio(ink, ground) >= AA_NORMAL_TEXT_RATIO);
  return passing ?? highestContrast(inks, ground) ?? fallback;
}
