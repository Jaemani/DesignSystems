import * as React from 'react';

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  /** Shown under the control when there is no error. */
  hint?: React.ReactNode;
  /** Replaces the hint and colours it danger. */
  error?: React.ReactNode;
  htmlFor?: string;
  children?: React.ReactNode;
}

/** Label + control + hint/error stack. Wrap every form control in one. */
export declare function Field(props: FieldProps): JSX.Element;
