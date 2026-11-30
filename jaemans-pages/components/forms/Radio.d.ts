import * as React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  description?: React.ReactNode;
}

/** One choice from a short, visible set. Share a `name` across the group. */
export declare function Radio(props: RadioProps): JSX.Element;
