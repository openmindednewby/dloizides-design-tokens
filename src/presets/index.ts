import type { DesignTokens } from '../types';

import { HARBOR_TOKENS } from './harbor';
import { DIGITALKIN_TOKENS } from './digitalkin';
import { EREVNA_TOKENS } from './erevna';
import { FLIER_TOKENS } from './flier';
import { INTERVIEWPREP_TOKENS } from './interviewprep';
import { JINX_TOKENS } from './jinx';
import { KATALOGOS_TOKENS } from './katalogos';
import { BRONZE_TOKENS } from './bronze';
import { NEXTGAME_TOKENS } from './nextgame';
import { SELIDA_TOKENS } from './selida';

export { HARBOR_TOKENS } from './harbor';
export { DIGITALKIN_TOKENS } from './digitalkin';
export { EREVNA_TOKENS } from './erevna';
export { FLIER_TOKENS } from './flier';
export { INTERVIEWPREP_TOKENS } from './interviewprep';
export { JINX_TOKENS } from './jinx';
export { KATALOGOS_TOKENS } from './katalogos';
export { BRONZE_APP_TOKENS } from './bronzeApp';
export { BRONZE_CSS_VAR_NAMES, BRONZE_CSS_VARS, BRONZE_TOKENS } from './bronze';
export { NEXTGAME_TOKENS } from './nextgame';
export { SELIDA_TOKENS } from './selida';

/** Every shipped app preset keyed by app slug. */
export const PRESETS: Readonly<Record<string, DesignTokens>> = {
  harbor: HARBOR_TOKENS,
  erevna: EREVNA_TOKENS,
  katalogos: KATALOGOS_TOKENS,
  digitalkin: DIGITALKIN_TOKENS,
  nextgame: NEXTGAME_TOKENS,
  interviewprep: INTERVIEWPREP_TOKENS,
  flier: FLIER_TOKENS,
  selida: SELIDA_TOKENS,
  jinx: JINX_TOKENS,
  bronze: BRONZE_TOKENS,
};
