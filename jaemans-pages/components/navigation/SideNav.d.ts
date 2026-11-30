import * as React from 'react';

export interface NavItem { value: string; label: React.ReactNode; icon?: React.ReactNode; trailing?: React.ReactNode }
export interface NavSection { label?: React.ReactNode; items: NavItem[] }

export interface SideNavProps extends React.HTMLAttributes<HTMLElement> {
  /** Grouped items; the group label renders as a mono uppercase eyebrow. */
  sections?: NavSection[];
  value?: string;
  onChange?: (value: string) => void;
}

/** Primary navigation for dashboards and docs. 236px wide (--sidebar-width). */
export declare function SideNav(props: SideNavProps): JSX.Element;
