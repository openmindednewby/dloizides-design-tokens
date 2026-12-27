/** Success and error colours of one mode: the text ink and the fill behind it. */
export interface StatusRoleColors {
  /** Success colour tuned for TEXT on this mode's grounds (semantic.success is tuned for light). */
  successText?: string;
  /** Fill behind `successText` (best-result row, saved banner). */
  successFill?: string;
  /** Error colour tuned for TEXT on this mode's grounds. */
  dangerText?: string;
  /** Fill behind `dangerText` (icon well, destructive button). */
  dangerFill?: string;
}
