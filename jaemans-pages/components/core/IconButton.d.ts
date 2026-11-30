import * as React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required — becomes aria-label and the native tooltip. */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline';
  /** Toggled state, e.g. a filter that is currently on. */
  active?: boolean;
  children?: React.ReactNode;
}

/** A square icon-only button for toolbars, table rows and panel headers. */
export declare function IconButton(props: IconButtonProps): JSX.Element;
