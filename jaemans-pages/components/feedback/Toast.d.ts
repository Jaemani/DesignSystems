import * as React from 'react';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Pass an <Icon/>; falls back to the tone's default glyph slot. */
  icon?: React.ReactNode;
  /** A single Button variant="link" — "Undo", "View logs". */
  action?: React.ReactNode;
  onClose?: () => void;
}

/** Transient confirmation, bottom-right. Never for errors the user must act on. */
export declare function Toast(props: ToastProps): JSX.Element;
