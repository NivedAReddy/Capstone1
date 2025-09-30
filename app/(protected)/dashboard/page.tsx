'use client';

import { useState, useEffect } from 'react';
import { CollegeCard } from '@/app/features/search/components/CollegeCard/index';
import { College } from '@/app/features/search/types/colleges.types';
import { authService } from '@/app/features/auth/services/auth.service';
import { SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';

export default function StudentDashboard() {
    const [savedColleges, setSavedColleges] = useState<College[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchFilter, setSearchFilter] = useState('');

    // Navigation links for the header
    const navLinks = [
        { href: '/dashboard', label: 'Dashboard', isActive: true },
        { href: '/search', label: 'Search' },
        { href: '/essay-guidance', label: 'Essay' },
    ];

    const fetchSavedColleges = async () => {
        const API_URL = process.env.API_URL || 'http://localhost:5000';
        const token = authService.getToken();

        setIsLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/database/list`, {
                headers: { 
                    'Authorization': `Bearer ${token}`
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch saved colleges');
            }

            const data = await response.json();
            setSavedColleges(data.colleges.map((college: any) => ({
                id: college.id,
                latest: {
                    school: {
                        name: college.college_name,
                        city: college.city,
                        state: college.state,
                        school_url: college.school_url,
                    },
                    admissions: {
                        admission_rate: {
                            overall: college.admission_rate,
                        },
                        sat_scores: {
                            percentile_75: {
                                critical_reading: college.sat_reading_75th,
                                math: college.sat_math_75th,
                            }
                        },
                        act_scores: {
                            percentile_75: {
                                cumulative: college.act_75th,
                            }
                        }
                    },
                    cost: {
                        tuition: {
                            in_state: college.tuition_in_state,
                        }
                    },
                    student: {
                        size: college.student_size,
                    }
                }
            })));
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An error occurred';
            setError(errorMessage);
            console.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedColleges();
    }, []);

    // Filter colleges based on search input
    const filteredColleges = savedColleges.filter(college => 
        college.latest?.school?.name?.toLowerCase().includes(searchFilter.toLowerCase()) ||
        college.latest?.school?.city?.toLowerCase().includes(searchFilter.toLowerCase()) ||
        college.latest?.school?.state?.toLowerCase().includes(searchFilter.toLowerCase())
    );

    return (
        <ResponsivePageLayout
            pageTitle="My Dashboard"
            navLinks={navLinks}
            headerChildren={
                <div className="ml-2">
                    <ProfileDropdown />
                </div>
            }
        >
		
            <div className="space-y-6">
                {/* Search Input */}
                <div className="relative w-full max-w-xl mx-auto mb-6">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Filter saved colleges..."
                        value={searchFilter}
                        onChange={(e) => setSearchFilter(e.target.value)}
                        className="pl-10 h-12 w-full bg-white border-gray-200 shadow-sm focus:border-primary"
                    />
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-xl">Saved Colleges</h3>
                        <p className="text-sm text-muted-foreground">
                            {filteredColleges.length} colleges
                        </p>
                    </div>
                    
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center p-8 space-y-4">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"/>
                            <p className="text-muted-foreground">Loading saved colleges...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center p-8 space-y-2">
                            <p className="text-red-500">{error}</p>
                            <button 
                                onClick={() => fetchSavedColleges()}
                                className="text-sm text-muted-foreground hover:text-foreground underline"
                            >
                                Try again
                            </button>
                        </div>
                    ) : savedColleges.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 space-y-2">
                            <p className="text-lg font-medium">No colleges saved yet</p>
                            <p className="text-sm text-muted-foreground">
                                Start exploring and add some to your dashboard!
                            </p>
                            <Button className="mt-4" asChild>
                                <a href="/search">Explore Colleges</a>
                            </Button>
                        </div>
                    ) : filteredColleges.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 space-y-2">
                            <p className="text-lg font-medium">No colleges match your filter</p>
                            <p className="text-sm text-muted-foreground">
                                Try adjusting your search terms
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{filteredColleges.map((college) => (
								<CollegeCard 
									key={college.id} 
									college={college} 
									isInDashboard={true}
									onUpdateDashboard={fetchSavedColleges}
								/>
							))}
						</div>
                    )}
                </div>

                <div className="space-y-2 mt-8 p-4 border rounded-lg">
                    <h3 className="font-bold">Upcoming Deadlines</h3>
                    <p className="text-gray-500">No upcoming deadlines</p>
                </div>
            </div>
        </ResponsivePageLayout>
    );
}