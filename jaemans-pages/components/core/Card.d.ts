import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'solid' | 'outline' | 'sunken';
  /** Apply --card-pad directly. Omit when the card contains its own header/body. */
  pad?: boolean;
  /** Hover lift + border brighten. Only when the whole card is a link. */
  interactive?: boolean;
  /** Renders the ruled header row. */
  title?: React.ReactNode;
  /** Right-aligned controls in the header row. */
  action?: React.ReactNode;
  children?: React.ReactNode;
}

/** The container primitive. Flat in Editorial mode, softly elevated in Console. */
export declare function Card(props: CardProps): JSX.Element;
