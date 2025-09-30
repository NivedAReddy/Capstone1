'use client';

import React, { useState, useEffect } from 'react';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import { SearchIcon } from 'lucide-react';

// Type definitions
interface Filter {
  label: string;
  id: 'financial-need' | 'essay' | 'amount' | 'applicants';
}

interface Opportunity {
  name: string;
  type: 'Financial Aid' | 'Scholarship';
  amount: string;
  essay: 'Yes' | 'No';
  financialNeed: 'Yes' | 'No' | 'N/A';
  applicants: string;
  description: string;
}

const ScholarshipFinancialAidExplorer: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<Filter['id'] | null>(null);
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filters: Filter[] = [
    { label: 'Financial Need', id: 'financial-need' },
    { label: 'Essay Required', id: 'essay' },
    { label: 'Amount Offered', id: 'amount' },
    { label: 'Number of Applicants', id: 'applicants' }
  ];

  const opportunities: Opportunity[] = [
    {
      name: 'FAFSA',
      type: 'Financial Aid',
      amount: 'Depends',
      essay: 'No',
      financialNeed: 'N/A',
      applicants: 'N/A',
      description: 'Federal Student Aid Application'
    },
    {
      name: 'Pell Grant',
      type: 'Financial Aid',
      amount: 'Up to $7,395',
      essay: 'No',
      financialNeed: 'Yes',
      applicants: 'N/A',
      description: 'Federal grant for undergraduate students'
    },
    {
      name: 'Merit Scholarship',
      type: 'Scholarship',
      amount: '$5,000',
      essay: 'Yes',
      financialNeed: 'No',
      applicants: '> 3k',
      description: 'Academic achievement based scholarship'
    },
    {
      name: 'Community Service Scholarship',
      type: 'Scholarship',
      amount: '$2,500',
      essay: 'Yes',
      financialNeed: 'No',
      applicants: '< 500',
      description: 'For students active in community service'
    }
  ];

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    { href: '/essay-guidance', label: 'Essay' },
    { href: '/resume-guidance', label: 'Resume' }
  ];

  return (
    <ResponsivePageLayout
      pageTitle="Scholarships and Financial Aid"
      navLinks={navLinks}
      headerChildren={<ProfileDropdown />}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Search bar */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search scholarships and financial aid..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`py-2 px-4 rounded-lg text-sm transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Filter Section (example: essay Yes/No) */}
        {selectedFilter === 'essay' && (
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>Yes</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>No</span>
            </label>
          </div>
        )}

        {/* Opportunity Cards */}
        <div className="space-y-4">
          {opportunities
            .filter((op) =>
              op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              op.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((opportunity, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow border border-gray-100 p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{opportunity.name}</h3>
                  <span className="text-sm px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                    {opportunity.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{opportunity.description}</p>
                <div className="text-sm grid grid-cols-2 gap-2 mt-2 text-gray-700">
                  <div>Amount: {opportunity.amount}</div>
                  <div>Essay: {opportunity.essay}</div>
                  <div>Financial Need: {opportunity.financialNeed}</div>
                  <div>
                    {opportunity.applicants !== 'N/A' ? `Applicants: ${opportunity.applicants}` : ''}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </ResponsivePageLayout>
  );
};

export default ScholarshipFinancialAidExplorer;
