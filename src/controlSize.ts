/** Box metrics of a control size: the visual height, the side padding and the label size, in px. */
export interface ControlSizeMetrics {
  height: number;
  paddingHorizontal: number;
  fontSize: number;
}

/** The minimum tap box in CSS px; a control drawn smaller reaches it through its hit area. */
export const TAP_TARGET_PX = 44;

/** The one visual height shared by buttons, selects, text inputs and the file picker; change it here to resize them all. */
export const CONTROL_HEIGHT_PX = 32;

/** The control size built on {@link CONTROL_HEIGHT_PX}: 12 px side padding and a 13 px label. */
export const CONTROL_SIZE: ControlSizeMetrics = { height: CONTROL_HEIGHT_PX, paddingHorizontal: 12, fontSize: 13 };

/** The vertical padding of every section, status and form row around its controls; a row hugs `CONTROL_HEIGHT_PX` plus this, never its own min-height. */
export const CONTROL_ROW_PADDING_PX = 4;

/** The side padding of a row that holds controls. */
export const CONTROL_ROW_PADDING_X_PX = 8;

/** The gap between stacked controls, so each one's tap box reaches {@link TAP_TARGET_PX}. */
export const CONTROL_GAP_PX = TAP_TARGET_PX - CONTROL_HEIGHT_PX;

/** The row box built on {@link CONTROL_ROW_PADDING_PX}: spread it into a row style. */
export const CONTROL_ROW_BOX = { paddingVertical: CONTROL_ROW_PADDING_PX, paddingHorizontal: CONTROL_ROW_PADDING_X_PX } as const;
