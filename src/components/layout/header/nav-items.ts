export type NavItem =
  | {
    type: 'link';
    href: string;
    label: string;
  }
  | {
    type: 'dropdown';
    label: string;
    items: { href: string; label: string; icon?: any }[];
  };

export const navItems: NavItem[] = [
  {
    type: 'link',
    href: '/',
    label: 'Accueil',
  },
  {
    type: 'link',
    label: 'Contact',
    href: '/contact',
  },
];
