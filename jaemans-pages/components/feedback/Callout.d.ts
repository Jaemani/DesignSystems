import * as React from 'react';

/**
 * Inline note inside documentation or a form.
 */
export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'accent' | 'success' | 'warning' | 'danger';
  title?: React.ReactNode;
  /** An <Icon/> at size 16 matching the tone. */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

/** Inline note inside documentation or a form — tinted panel, full border, no left-bar. */
export declare function Callout(props: CalloutProps): JSX.Element;
