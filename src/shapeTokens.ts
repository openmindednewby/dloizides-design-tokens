/** Typography tokens. `fontFamily` mirrors `TenantThemeConfig`; `monoFamily` is an optional superset. */
export interface Typography {
  /** UI font-family stack */
  fontFamily: string;
  /** Optional monospace font-family stack (ids, scores, dates) */
  monoFamily?: string;
  /** Heading size multiplier (default 1) */
  headingScale: number;
  /** Font of every shared part's text. Omitted: the parts keep the system font. */
  textFont?: string;
}

/** Corner-radius scale. Values are CSS length strings (e.g. '12px'). */
export interface Radii {
  xs: string;
  sm: string;
  /** The default radius (Harbor's `--r`). */
  md: string;
  lg: string;
  pill: string;
  /** Shared parts: a card. Omitted roles leave each part its own corner. */
  card?: string;
  /** Shared parts: a card inside a card. */
  panel?: string;
  /** Shared parts: a row inside a card. */
  row?: string;
  /** Shared parts: buttons and menu rows. */
  control?: string;
  /** Shared parts: status badges. */
  badge?: string;
}
