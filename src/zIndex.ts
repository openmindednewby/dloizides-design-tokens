/**
 * The shared overlay stacking scale — one named z-index per layer, ordered low to high.
 *
 * react-native-web mounts `Modal` in a body-level `position: fixed` container at
 * `zIndex: 9999` (react-native-web `Modal/ModalAnimation.js`). We cannot move that number,
 * so the scale is built around it: everything a Modal must cover sits below it, and
 * everything that must stay usable WITH a Modal open (body-portalled menus, toasts, the
 * blocking warm-up overlay) sits above it.
 *
 * Values only — framework-agnostic, usable as an RN `zIndex` or a CSS `z-index`.
 */

/** react-native-web's fixed Modal layer. A constant of the library, not a design choice. */
export const RN_WEB_MODAL_Z_INDEX = 9999;

const BASE = 0;
const STICKY = 2;
const RAISED = 30;
const DRAWER = 50;
const PALETTE = 60;
const DROPDOWN = 1000;
const POPOVER = RN_WEB_MODAL_Z_INDEX + 1;
const TOAST_HEADROOM = 100;
const TOAST = POPOVER + TOAST_HEADROOM;
const BLOCKING = 100000;

/**
 * - `base`: in-flow content.
 * - `sticky`: sticky table headers / columns.
 * - `raised`: in-tree elements lifted over their siblings (cards, row chrome).
 * - `drawer`: the mobile navigation drawer + scrim.
 * - `palette`: the command palette, above the drawer.
 * - `dropdown`: an in-tree (non-portalled) dropdown, or an anchor lifted while its menu is open.
 * - `modal`: react-native-web's Modal container (read-only — RN-web sets it).
 * - `popover`: every body-portalled menu / popover; clears an open Modal so a dropdown inside a
 *   dialog paints above it and receives the click.
 * - `toast`: toasts stay readable over an open popover.
 * - `blocking`: the full-screen blocking overlay (service warm-up); covers everything.
 */
export const Z_INDEX = {
  base: BASE,
  sticky: STICKY,
  raised: RAISED,
  drawer: DRAWER,
  palette: PALETTE,
  dropdown: DROPDOWN,
  modal: RN_WEB_MODAL_Z_INDEX,
  popover: POPOVER,
  toast: TOAST,
  blocking: BLOCKING,
} as const;

export type ZIndexLayer = keyof typeof Z_INDEX;

/** The layers in stacking order, lowest first. */
export const Z_INDEX_ORDER: readonly ZIndexLayer[] = [
  'base',
  'sticky',
  'raised',
  'drawer',
  'palette',
  'dropdown',
  'modal',
  'popover',
  'toast',
  'blocking',
];
