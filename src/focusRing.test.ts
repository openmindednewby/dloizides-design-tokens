import { contrastRatio } from './contrast';
import { FOCUS_RING, focusRingOutline, isFocusVisible, resolveFocusRingColor } from './focusRing';

describe('resolveFocusRingColor', () => {
  it('uses the explicit focusRing token as-is', () => {
    const color = resolveFocusRingColor({ focusRing: 'rgba(1, 2, 3, 0.5)', primary: '#4f5b93', text: '#111111', background: '#ffffff' });
    expect(color).toBe('rgba(1, 2, 3, 0.5)');
  });

  it('uses primary when it reaches 3:1 on a light ground', () => {
    expect(resolveFocusRingColor({ primary: '#4f5b93', text: '#111111', background: '#ffffff' })).toBe('#4f5b93');
  });

  it('falls to the lighter brand step when primary is under 3:1 on a dark ground', () => {
    const color = resolveFocusRingColor({ primary: '#4f5b93', primaryLight: '#a5b0e0', text: '#f5f5f5', background: '#121212' });
    expect(color).toBe('#a5b0e0');
    expect(contrastRatio(color, '#121212')).toBeGreaterThanOrEqual(3);
  });

  it('falls to text when no brand step reaches 3:1', () => {
    expect(resolveFocusRingColor({ primary: '#4f5b93', text: '#f5f5f5', background: '#121212' })).toBe('#f5f5f5');
  });

  it('skips a non-hex brand step it cannot score', () => {
    expect(resolveFocusRingColor({ primary: 'rgb(79, 91, 147)', text: '#f5f5f5', background: '#121212' })).toBe('#f5f5f5');
  });

  it('returns primary when the ground cannot be scored', () => {
    expect(resolveFocusRingColor({ primary: '#4f5b93', text: '#111111', background: 'transparent' })).toBe('#4f5b93');
  });
});

describe('focusRingOutline', () => {
  it('draws a 2 px solid ring 2 px outside the control', () => {
    expect(FOCUS_RING).toEqual({ width: 2, offset: 2, style: 'solid' });
    expect(focusRingOutline('#4f5b93')).toEqual({ outlineColor: '#4f5b93', outlineOffset: 2, outlineStyle: 'solid', outlineWidth: 2 });
  });
});

describe('isFocusVisible', () => {
  it('reads :focus-visible from the target', () => {
    expect(isFocusVisible({ matches: (selector: string) => selector === ':focus-visible' })).toBe(true);
    expect(isFocusVisible({ matches: () => false })).toBe(false);
  });

  it('counts a target without matches as visible', () => {
    expect(isFocusVisible(undefined)).toBe(true);
    expect(isFocusVisible({})).toBe(true);
  });

  it('counts a browser that rejects the selector as visible', () => {
    expect(isFocusVisible({ matches: () => { throw new Error('bad selector'); } })).toBe(true);
  });
});
