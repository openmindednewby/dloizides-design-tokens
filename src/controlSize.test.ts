import { CONTROL_GAP_PX, CONTROL_HEIGHT_PX, CONTROL_ROW_BOX, CONTROL_SIZE, TAP_TARGET_PX } from './index';

describe('CONTROL_SIZE', () => {
  it('as the shared control size, takes its height from CONTROL_HEIGHT_PX', () => {
    const size = CONTROL_SIZE;

    expect(size).toEqual({ height: CONTROL_HEIGHT_PX, paddingHorizontal: 12, fontSize: 13 });
  });

  it('against the tap target, sits under it so the hit area must lift it', () => {
    const height = CONTROL_HEIGHT_PX;

    expect(height).toBeLessThan(TAP_TARGET_PX);
  });
});

describe('CONTROL_ROW_BOX', () => {
  it('as the row box, pads 4 px top and bottom and 8 px at the sides', () => {
    const box = CONTROL_ROW_BOX;

    expect(box).toEqual({ paddingVertical: 4, paddingHorizontal: 8 });
  });
});

describe('CONTROL_GAP_PX', () => {
  it('between stacked controls, is the tap target minus the control height', () => {
    const gap = CONTROL_GAP_PX;

    expect(gap).toBe(12);
  });
});
