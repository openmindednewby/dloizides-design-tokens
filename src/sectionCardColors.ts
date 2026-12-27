/** Colours of a stacked page-section card: ground, sticky label bar, lifted edge and shadow. */
export interface SectionCardColors {
  /** Ground of a stacked page-section card. Consumers fall back to `background`. */
  sectionGround?: string;
  /** Ground of a section card's sticky label bar. Consumers fall back to `text`. */
  sectionLabelGround?: string;
  /** Title colour on the section label bar. Consumers fall back to `surface`. */
  sectionLabelText?: string;
  /** Solid lifted edge under a section card. Consumers fall back to `border`. */
  sectionEdge?: string;
  /** Soft drop-shadow colour of a lifted section card. Consumers fall back to `divider`. */
  sectionShadow?: string;
}
