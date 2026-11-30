import * as React from 'react';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

/** Instant-effect toggle for settings rows and toolbars. */
export declare function Switch(props: SwitchProps): JSX.Element;
