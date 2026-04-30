export interface NavItem {
  label: string;
  href: string;
}

export interface WorkItem {
  name: string;
  description: string;
  slug: string;
}

export interface ContactGroup {
  title: string;
  lines: string[];
  href?: string;
}
