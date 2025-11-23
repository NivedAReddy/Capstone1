'use client';

import { Button } from '@/components/ui/button';
import { College } from '../../types/colleges.types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { ExternalLink, BookmarkPlus, BookmarkMinus } from 'lucide-react';
import { authService } from '@/app/features/auth/services/auth.service';
import { useState, useEffect } from 'react';

interface CollegeCardProps {
  college: College;
  onUpdateDashboard?: () => void;
  isInDashboard: boolean; // No longer optional
}

export function CollegeCard({ college, onUpdateDashboard, isInDashboard: initialIsInDashboard }: CollegeCardProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isInDashboard, setIsInDashboard] = useState(initialIsInDashboard);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

    // Use the provided isInDashboard value when it changes
    useEffect(() => {
        setIsInDashboard(initialIsInDashboard);
    }, [initialIsInDashboard]);

    async function handleCollegeAction() {
        setIsLoading(true);
        setError(null);
        const token = authService.getToken();

        try {
            if (isInDashboard) {
                // Find the college ID in the dashboard before attempting to remove
                const listResponse = await fetch(`${API_URL}/api/database/list`, {
                    headers: { 
                        'Authorization': `Bearer ${token}`
                    },
                });
                
                if (!listResponse.ok) {
                    throw new Error('Failed to get dashboard colleges');
                }
                
                const listData = await listResponse.json();
                const dashboardCollege = listData.colleges.find(
                    (dc: any) => dc.college_name === college.latest?.school?.name
                );
                
                if (!dashboardCollege) {
                    throw new Error('College not found in dashboard');
                }
                
                // Now remove the college using its dashboard ID
                const response = await fetch(`${API_URL}/api/database/delete/${dashboardCollege.id}`, {
                    method: 'DELETE',
                    headers: { 
                        'Authorization': `Bearer ${token}`
                    },
                });

                if (!response.ok) {
                    const error = await response.json();
                    throw new Error(error.message || 'Failed to remove college');
                }

                // Update local state
                setIsInDashboard(false);
                
                // Call parent callback to refresh the dashboard list
                if (onUpdateDashboard) {
                    onUpdateDashboard();
                }
            } else {
                // Add college to dashboard
                const response = await fetch(`${API_URL}/api/database/insert`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(college),
                });

                if (!response.ok) {
                    const error = await response.json();
                    throw new Error(error.message || 'Failed to add college');
                }

                // Update local state
                setIsInDashboard(true);
                
                // Call parent callback to refresh the dashboard list
                if (onUpdateDashboard) {
                    onUpdateDashboard();
                }
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : 'An error occurred');
            console.error('College action error:', error);
        } finally {
            setIsLoading(false);
        }
    }

    const school = college.latest?.school;
    const admissions = college.latest?.admissions;
    const cost = college.latest?.cost;
    const student = college.latest?.student;

    // Calculate combined SAT score for 75th percentile
    const satScore = admissions?.sat_scores?.percentile_75;
    const combinedSAT = satScore ?
        (satScore.critical_reading || 0) + (satScore.math || 0) : null;

    const actScore = admissions?.act_scores?.percentile_75?.cumulative;

    if (!school?.name) return null;

    return (
        <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div className="mr-2">
                        <CardTitle className="text-lg sm:text-xl line-clamp-2">{school.name}</CardTitle>
                        <CardDescription>
                            {school.city}, {school.state}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                        {school.school_url && (
                            <a
                                href={`https://${school.school_url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit college website"
                            >
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                            </a>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <p className="text-xs text-muted-foreground">Acceptance Rate</p>
                            <p className="text-base font-medium">
                                {admissions?.admission_rate?.overall 
                                    ? `${(admissions.admission_rate.overall * 100).toFixed(1)}%` 
                                    : 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Student Population</p>
                            <p className="text-base font-medium">
                                {student?.size 
                                    ? student.size.toLocaleString() 
                                    : 'N/A'}
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">Tuition (In-State)</p>
                        <p className="text-base font-medium">
                            {cost?.tuition?.in_state 
                                ? `$${cost.tuition.in_state.toLocaleString()}` 
                                : 'N/A'}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <p className="text-xs text-muted-foreground">75th Percentile SAT</p>
                            <p className="text-base font-medium">
                                {combinedSAT || 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">75th Percentile ACT</p>
                            <p className="text-base font-medium">
                                {actScore || 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="pt-0">
                <Button 
                    onClick={handleCollegeAction} 
                    disabled={isLoading}
                    variant={isInDashboard ? 'default' : 'default'}
                    className={`w-full ${isInDashboard ? 'bg-green-600 hover:bg-green-700' : ''}`}
                >
                    {isLoading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            {isInDashboard ? (
                                <>
                                    <BookmarkMinus className="h-4 w-4" />
                                    <span>Remove from Dashboard</span>
                                </>
                            ) : (
                                <>
                                    <BookmarkPlus className="h-4 w-4" />
                                    <span>Add to Dashboard</span>
                                </>
                            )}
                        </span>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
}