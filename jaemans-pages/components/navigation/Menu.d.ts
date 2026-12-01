import * as React from 'react';

export interface MenuItem {
  label: string;
  /** A link item. Leave out for a button item. */
  href?: string;
  hrefLang?: string;
  lang?: string;
  onClick?: () => void;
  /** Marks the selected item (check mark, primary text, aria-current). */
  current?: boolean;
  /** Short mono hint on the right, e.g. a language code. */
  hint?: string;
}

export interface MenuProps {
  /** Text on the trigger — usually the current value. */
  label: React.ReactNode;
  items: MenuItem[];
  /** `mono` sets the trigger in the label face (codes like KO / EN). */
  variant?: 'mono';
  /** Which edge the list aligns to. Default `end` (right), for menus in a header. */
  align?: 'start' | 'end';
  ariaLabel?: string;
  className?: string;
}

/** Drawn dropdown: same list on every device, unlike a native select. No script needed to open. */
export declare function Menu(props: MenuProps): JSX.Element;
