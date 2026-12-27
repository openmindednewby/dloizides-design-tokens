/** Extra brand tones beyond the base `primary`. Stack-A extension. */
export interface BrandExtras {
  /** Pressed/active brand (`--brand-press`) */
  press: string;
  /** Soft brand tint (`--brand-soft`) */
  soft: string;
  /** Focus-ring brand tint (`--brand-ring`) */
  ring: string;
  /** Active/selected section colour (Harbor `--sel`) */
  selected?: string;
}
