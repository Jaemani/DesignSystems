import * as React from 'react';

export interface SelectOption { value: string; label: string }

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Strings are used as both value and label. */
  options?: Array<string | SelectOption>;
  size?: 'sm' | 'md';
  invalid?: boolean;
}

/** Native select with system chrome — same box as Input. */
export declare function Select(props: SelectProps): JSX.Element;
