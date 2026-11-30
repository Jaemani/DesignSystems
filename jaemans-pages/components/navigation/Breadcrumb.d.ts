import * as React from 'react';

export interface CrumbItem { label: React.ReactNode; href?: string }

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items?: Array<string | CrumbItem>;
  /** Default "/". Use "›" only in Editorial mode. */
  separator?: React.ReactNode;
}

/** Path trail above a page title in dashboards and docs. */
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
