import * as React from 'react';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

/** A single key cap. Compose several for a chord. */
export declare function Kbd(props: KbdProps): JSX.Element;
