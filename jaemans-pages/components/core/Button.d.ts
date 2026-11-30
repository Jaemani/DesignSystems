import * as React from 'react';

/**
 * The system's primary action control.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = the one committing action on a view. secondary is the workhorse. link is inline in prose. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link';
  size?: 'sm' | 'md' | 'lg';
  /** Stretch to the container width (forms, mobile sheets). */
  full?: boolean;
  /** Swaps the leading icon for a spinner and disables the button. */
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

/** The system's primary action control. One primary button per view. */
export declare function Button(props: ButtonProps): JSX.Element;
