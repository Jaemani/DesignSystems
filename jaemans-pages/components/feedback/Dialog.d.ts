import * as React from 'react';

export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  title?: React.ReactNode;
  /** One or two sentences stating the consequence of the action. */
  description?: React.ReactNode;
  /** Buttons, right-aligned. Cancel first, commit last. */
  footer?: React.ReactNode;
  onClose?: () => void;
  /** false = Esc and backdrop click do nothing; the footer must offer the way out. For destructive confirmations mid-flow. */
  dismissible?: boolean;
  /** Max width in px. 440 default, 560 for forms, 720 for content. */
  width?: number;
  children?: React.ReactNode;
}

/** Modal panel over a blurred scrim.
 *  Guarantees: labelled by its title and described by its description (auto ids); initial focus on
 *  [data-autofocus] or the first focusable; Tab is trapped inside; focus returns to the opener on close;
 *  body scroll is locked; Esc and backdrop close it unless dismissible={false}. */
export declare function Dialog(props: DialogProps): JSX.Element | null;
