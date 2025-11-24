'use client';

import { usePathname } from 'next/navigation';

export interface NavLink {
  href: string;
  label: string;
  isActive?: boolean;
}

// Define all main navigation links
const NAV_LINKS: Omit<NavLink, 'isActive'>[] = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/search', label: 'Search' },
  { href: '/essay-guidance', label: 'Essay' },
  { href: '/resume-guidance', label: 'Resume' },
  { href: '/counselor-dashboard', label: 'Counselor' },
];

export function useNavigation(): NavLink[] {
  const pathname = usePathname();
  
  return NAV_LINKS.map(link => ({
    ...link,
    isActive: pathname === link.href
  }));
}

// Helper function for pages that need a subset of navigation
export function useFilteredNavigation(excludeCurrentPage = false): NavLink[] {
  const pathname = usePathname();
  const allLinks = useNavigation();
  
  if (excludeCurrentPage) {
    return allLinks.filter(link => link.href !== pathname);
  }
  
  return allLinks;
}

// For pages that want to show specific links only
export function getStaticNavLinks(activePath?: string): NavLink[] {
  return NAV_LINKS.map(link => ({
    ...link,
    isActive: link.href === activePath
  }));
}
