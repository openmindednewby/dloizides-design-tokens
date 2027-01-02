import { CHIP_SIZE, chipPaddingVertical } from './chipSize';

describe('CHIP_SIZE', () => {
  it('is the approved 23 px pill with 12 px text', () => {
    expect([CHIP_SIZE.height, CHIP_SIZE.fontSize, CHIP_SIZE.lineHeight, CHIP_SIZE.paddingHorizontal, CHIP_SIZE.borderWidth]).toEqual([23, 12, 17, 10, 1]);
  });

  it.each([
    [false, 0],
    [true, 1],
  ])('with bordered=%s, line plus padding plus border adds up to the chip height', (bordered, border) => {
    const height = CHIP_SIZE.lineHeight + 2 * chipPaddingVertical(bordered) + 2 * border * CHIP_SIZE.borderWidth;

    expect(height).toBe(CHIP_SIZE.height);
  });
});
