import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  size?: 'sm' | 'md';
  invalid?: boolean;
  /** Leading adornment, usually an Icon at size 14. */
  icon?: React.ReactNode;
  /** Trailing adornment — a unit, a Kbd hint, a count. */
  trailing?: React.ReactNode;
  /** Render a textarea instead. */
  multiline?: boolean;
}

/** Single-line or multiline text control. */
export declare function Input(props: InputProps): JSX.Element;
