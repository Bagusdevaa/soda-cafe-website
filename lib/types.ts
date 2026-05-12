export type MenuTag = 'Popular' | 'Vegan' | 'Signature';

export interface MenuItem {
  n: string;
  d: string;
  p: string;
  t: MenuTag[];
}

export type MenuCategory = 'Brunch' | 'Dinner' | 'Drinks';

export interface DayPhase {
  time: string;
  mood: string;
  desc: string;
  bg: string;
  fg: string;
  accent: string;
}

export interface PopularTime {
  h: number;
  p: number;
}

export type ReviewSize = 'sm' | 'md' | 'lg';

export interface Review {
  size: ReviewSize;
  text: string;
  author: string;
  stars: number;
  translated?: boolean;
  owner?: string;
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
  decimal?: number;
}

export interface NavItem {
  label: string;
  href: string;
}
