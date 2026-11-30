import * as React from 'react';

export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Short label, sentence case, no period. May include a <Kbd/>. */
  content: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  children?: React.ReactNode;
}

/** Names an icon-only control or shows its shortcut. Never holds essential information. */
export declare function Tooltip(props: TooltipProps): JSX.Element;
