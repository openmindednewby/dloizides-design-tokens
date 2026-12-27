import { RN_WEB_MODAL_Z_INDEX, Z_INDEX, Z_INDEX_ORDER } from './zIndex';

describe('Z_INDEX', () => {
  it('lists every layer exactly once in the order', () => {
    expect([...Z_INDEX_ORDER].sort()).toEqual(Object.keys(Z_INDEX).sort());
  });

  it('is strictly ascending in stacking order', () => {
    const values = Z_INDEX_ORDER.map((layer) => Z_INDEX[layer]);
    values.slice(1).forEach((value, i) => expect(value).toBeGreaterThan(values[i]));
  });

  it('pins the modal layer to react-native-web Modal (9999)', () => {
    expect(RN_WEB_MODAL_Z_INDEX).toBe(9999);
    expect(Z_INDEX.modal).toBe(RN_WEB_MODAL_Z_INDEX);
  });

  it('puts portalled menus above an open Modal', () => {
    expect(Z_INDEX.popover).toBeGreaterThan(RN_WEB_MODAL_Z_INDEX);
  });

  it('keeps toasts above an open popover and the blocking overlay above everything', () => {
    expect(Z_INDEX.toast).toBeGreaterThan(Z_INDEX.popover);
    const others = Z_INDEX_ORDER.filter((layer) => layer !== 'blocking').map((l) => Z_INDEX[l]);
    expect(Math.max(...others)).toBeLessThan(Z_INDEX.blocking);
  });

  it('keeps the drawer below the palette and both below in-page dropdowns', () => {
    expect(Z_INDEX.drawer).toBeLessThan(Z_INDEX.palette);
    expect(Z_INDEX.palette).toBeLessThan(Z_INDEX.dropdown);
    expect(Z_INDEX.dropdown).toBeLessThan(Z_INDEX.modal);
  });
});
