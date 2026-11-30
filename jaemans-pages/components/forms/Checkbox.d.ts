import * as React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Second line under the label for consequences ("Sends an email to the team"). */
  description?: React.ReactNode;
}

/** Independent on/off choice inside a form. */
export declare function Checkbox(props: CheckboxProps): JSX.Element;
