'use client';

import { useFilters } from '../../store/filters.context';
import { useSearch } from '../../hooks/useSearch';
import { CollegeCard } from '../CollegeCard';
import { useMemo, useEffect, useState, useCallback } from 'react';
import { SortControls } from '../Filters/SortControls';
import { authService } from '@/app/features/auth/services/auth.service';
import { College } from '../../types/colleges.types';

interface SearchGridProps {
    searchQuery: string;
}

export const SearchGrid: React.FC<SearchGridProps> = ({ searchQuery }) => {
    const { filters } = useFilters();
    const { colleges, isLoading, error, retrySearch } = useSearch(searchQuery, filters);
    const [dashboardColleges, setDashboardColleges] = useState<string[]>([]);
    const [dashboardLoading, setDashboardLoading] = useState(false);

    // Function to fetch user's saved colleges - only fetch once at component mount
    const fetchDashboardColleges = useCallback(async () => {
        const token = authService.getToken();
        if (!token) return;

        setDashboardLoading(true);
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
            const response = await fetch(`${API_URL}/api/database/list`, {
                headers: { 
                    'Authorization': `Bearer ${token}`
                },
            });

            if (response.ok) {
                const data = await response.json();
                // Extract just the college names for efficient lookups
                const collegeNames: string[] = (data.colleges as { college_name: string }[]).map((college: { college_name: string }) => college.college_name);
                setDashboardColleges(collegeNames);
            }
        } catch (err) {
            console.error('Error fetching dashboard colleges:', err);
        } finally {
            setDashboardLoading(false);
        }
    }, []);

    // Fetch dashboard colleges when component mounts
    useEffect(() => {
        fetchDashboardColleges();
    }, [fetchDashboardColleges]);

    // Function to check if a college is in the user's dashboard - using in-memory array
    const isCollegeInDashboard = useCallback((collegeName: string) => {
        return dashboardColleges.includes(collegeName);
    }, [dashboardColleges]);

    const sortedColleges = useMemo(() => {
        if (!colleges) return [];

        return [...colleges].sort((a, b) => {
            if(!filters.sortBy) return 0;

            switch (filters.sortBy) {
                case 'name':
                    const nameA = a.latest?.school?.name || '';
                    const nameB = b.latest?.school?.name || '';
                    return filters.sortOrder === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
                case 'tuition': 
                    const tuitionA = a.latest?.cost?.tuition?.in_state || 0;
                    const tuitionB = b.latest?.cost?.tuition?.in_state || 0;
                    return filters.sortOrder === 'asc' ? tuitionA - tuitionB : tuitionB - tuitionA;
                case 'acceptance':
                    const acceptanceA = a.latest?.admissions?.admission_rate?.overall || 0; 
                    const acceptanceB = b.latest?.admissions?.admission_rate?.overall || 0;
                    return filters.sortOrder === 'asc' ? acceptanceA - acceptanceB : acceptanceB - acceptanceA; 
                case 'population': 
                    const populationA = a.latest?.student?.size || 0;
                    const populationB = b.latest?.student?.size || 0;
                    return filters.sortOrder === 'asc' ? populationA - populationB : populationB - populationA;
                case 'act': 
                    const actA = a.latest?.admissions?.act_scores?.percentile_75?.cumulative || 0;
                    const actB = b.latest?.admissions?.act_scores?.percentile_75?.cumulative || 0;
                    return filters.sortOrder === 'asc' ? actA - actB : actB - actA; 
                case 'sat':
                    const satScoreA = a.latest?.admissions?.sat_scores?.percentile_75;
                    const satScoreB = b.latest?.admissions?.sat_scores?.percentile_75;
                    const combinedSATA = satScoreA ? (satScoreA.critical_reading || 0) + (satScoreA.math || 0) : 0;
                    const combinedSATB = satScoreB ? (satScoreB.critical_reading || 0) + (satScoreB.math || 0) : 0;
                    return filters.sortOrder === 'asc' ? combinedSATA - combinedSATB : combinedSATB - combinedSATA;
                default:
                    return 0;
            }
        });
    }, [colleges, filters.sortBy, filters.sortOrder]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"/>
                <p className="text-muted-foreground">Finding colleges...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-4 bg-white rounded-lg shadow-sm">
                <div className="text-red-500 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                </div>
                <p className="text-lg font-medium text-gray-800">Error Loading Colleges</p>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                    We couldn't load the college data. This might be due to a connection issue.
                </p>
                <button 
                    onClick={retrySearch}
                    className="mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
                >
                    Retry Search
                </button>
            </div>
        );
    }
	
    if (!colleges || colleges.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-2 bg-white rounded-lg shadow-sm">
                <p className="text-lg font-medium text-gray-800">No colleges found</p>
                <p className="text-sm text-muted-foreground">
                    Try adjusting your search or filters
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6 bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-center px-2">
                <p className="text-sm text-muted-foreground">
                    Found {sortedColleges.length} colleges
                </p>
                <SortControls />
            </div>

            <div className="grid grid-cols-1 gap-4 
                sm:grid-cols-2 
                md:grid-cols-2 
                lg:grid-cols-3 
                xl:grid-cols-3 
                2xl:grid-cols-4
                transition-all duration-300 ease-in-out">
                {sortedColleges.map((college, index) => (
                    <div 
                        key={`${college.latest?.school?.name}-${index}`}
                        className="transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
                    >
                        <CollegeCard 
                            college={college}
                            isInDashboard={isCollegeInDashboard(college.latest?.school?.name || '')}
                            onUpdateDashboard={fetchDashboardColleges}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};