'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { SearchGrid } from '@/app/features/search/components/SearchGrid';
import { ResponsiveFiltersPanel, MobileFilterToggle } from '@/components/responsive/ResponsiveFiltersPanel';
import { FiltersProvider } from '@/app/features/search/store/filters.context';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/search", label: "Search", isActive: true },
  { href: "/essay-guidance", label: "Essay" },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiltersPanelOpen, setIsFiltersPanelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setIsFiltersPanelOpen(false);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <FiltersProvider>
      <ResponsivePageLayout
        pageTitle="Search Colleges"
        navLinks={navLinks}
        headerChildren={<ProfileDropdown />}
        mobileFilterButton={
          <MobileFilterToggle onClick={() => setIsFiltersPanelOpen(true)} />
        }
        sidebar={<ResponsiveFiltersPanel variant="desktop" />}
      >
        {/* Mobile filter */}
        <ResponsiveFiltersPanel
          variant="mobile"
          isOpen={isMobile && isFiltersPanelOpen}
          onClose={() => setIsFiltersPanelOpen(false)}
        />

        {/* Search bar */}
        <div className="relative w-full max-w-xl mx-auto mb-6">
          <Input
            placeholder="Search for colleges..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Results */}
        <SearchGrid searchQuery={searchQuery} />
      </ResponsivePageLayout>
    </FiltersProvider>
  );
}