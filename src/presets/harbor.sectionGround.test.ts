import { HARBOR_TOKENS } from './harbor';
import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '../contrast';

describe('HARBOR_TOKENS sectionGround', () => {
  it('in light mode, is the owner section grey', () => {
    const ground = HARBOR_TOKENS.light.sectionGround;

    expect(ground).toBe('#f3f6f9');
  });

  it('in both modes, keeps body and secondary text readable on the section ground', () => {
    const ratios = [HARBOR_TOKENS.light, HARBOR_TOKENS.dark].flatMap((mode) => [mode.text, mode.textSecondary].map((ink) => contrastRatio(ink, mode.sectionGround ?? mode.background)));

    const unreadable = ratios.filter((ratio) => ratio < AA_NORMAL_TEXT_RATIO);

    expect(unreadable).toEqual([]);
  });

  it('in both modes, keeps the section label title readable on its dark bar', () => {
    const ratios = [HARBOR_TOKENS.light, HARBOR_TOKENS.dark].map((mode) => contrastRatio(mode.sectionLabelText ?? mode.surface, mode.sectionLabelGround ?? mode.text));

    const unreadable = ratios.filter((ratio) => ratio < AA_NORMAL_TEXT_RATIO);

    expect(unreadable).toEqual([]);
  });
});
