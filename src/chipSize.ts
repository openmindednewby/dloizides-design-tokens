/** Box metrics of the one chip shape: status pills, badges, filter and choice chips. */
export interface ChipSizeMetrics {
  height: number;
  fontSize: number;
  lineHeight: number;
  paddingHorizontal: number;
  radius: number;
  borderWidth: number;
}

/** The one visual height of every chip, pill and badge (owner pick D-CHIP-SIZE option A); change it here to resize them all. */
export const CHIP_HEIGHT_PX = 23;

/** The chip built on {@link CHIP_HEIGHT_PX}: 12 px text on a 17 px line, 10 px side padding, fully round, 1 px border when outlined. */
export const CHIP_SIZE: ChipSizeMetrics = { height: CHIP_HEIGHT_PX, fontSize: 12, lineHeight: 17, paddingHorizontal: 10, radius: 999, borderWidth: 1 };

/** The vertical padding that makes a chip {@link CHIP_HEIGHT_PX} tall; an outlined chip gives its border width back. */
export function chipPaddingVertical(bordered: boolean): number {
  const open = (CHIP_SIZE.height - CHIP_SIZE.lineHeight) / 2;
  return bordered ? open - CHIP_SIZE.borderWidth : open;
}
