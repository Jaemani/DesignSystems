import * as React from 'react';

export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
  /** Omit to render the labelled placeholder — that is the intended state until real imagery exists. */
  src?: string;
  alt?: string;
  /** CSS aspect-ratio string: "16 / 9", "4 / 3", "1 / 1". */
  ratio?: string;
  caption?: React.ReactNode;
  /** Placeholder label — say what belongs here ("Dashboard screenshot"). */
  label?: string;
  /** Break out to the page padding. Editorial hero images only. */
  bleed?: boolean;
}

/** Every image in the system goes through Figure — it owns the frame, ratio, radius and caption. */
export declare function Figure(props: FigureProps): JSX.Element;
