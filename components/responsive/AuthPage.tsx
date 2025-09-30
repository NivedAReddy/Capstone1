'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuthForm } from '@/app/features/auth/hooks/useAuthForm';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface AuthPageProps {
    type: 'login' | 'signup';
    title: string;
    subtitle: string;
    bgColor: string;
    showForgotPassword?: boolean; // New prop for showing forgot password link
}

export default function AuthPage({ type, title, subtitle, bgColor, showForgotPassword = false }: AuthPageProps) {
    const { error, loading, handleSubmit } = useAuthForm(type);
    const [showPassword, setShowPassword] = useState(false);
    const [mounted, setMounted] = useState(false);
    const currentYear = new Date().getFullYear();

    // Handle client-side mounting
    useEffect(() => {
        setMounted(true);
    }, []);

    // Skeleton loader during SSR or before client hydration
    if (!mounted) {
        return (
            <div className="animate-pulse space-y-6">
                <div className="flex justify-center">
                    <div className="h-12 w-12 rounded-full bg-gray-200"></div>
                </div>
                <div className="h-6 w-3/4 bg-gray-200 rounded mx-auto"></div>
                <div className="h-4 w-1/2 bg-gray-200 rounded mx-auto"></div>
                <div className="space-y-4">
                    <div className="h-10 bg-gray-200 rounded"></div>
                    <div className="h-10 bg-gray-200 rounded"></div>
                    <div className="h-10 bg-gray-200 rounded"></div>
                </div>
                <div className="h-10 w-full bg-gray-200 rounded"></div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
            {/* Header */}
            <header className="w-full bg-primary shadow-md">
                <div className="max-w-[1400px] mx-auto">
                    <div className="flex items-center justify-between px-4 sm:px-6 h-16">
                        <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
                            <svg
                                className="w-7 h-7 sm:w-8 sm:h-8 text-primary-foreground"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M21 10L12 5L3 10L12 15L21 10Z" />
                                <path d="M21 16L12 21L3 16" />
                            </svg>
                            <h1 className="font-semibold text-xl sm:text-2xl text-primary-foreground tracking-tight">
                                Collegiate
                            </h1>
                        </Link>

                        <nav className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                            <Link href="/search">
                                <Button variant="ghost" className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10">
                                    Explore
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="ghost" className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10">
                                    Login
                                </Button>
                            </Link>
                            <Link href="/signup">
                                <Button variant="outline" className="bg-white text-primary hover:bg-white/90">
                                    Sign Up
                                </Button>
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
                <Card className="w-full max-w-md sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto shadow-lg">
                    <CardHeader className="text-center pb-4">
                        <CardTitle className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800">
                            {title}
                        </CardTitle>
                        <CardDescription className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-600 mt-2">
                            {subtitle}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 sm:space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-8 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-6">
                        {error && (
                            <Alert variant="destructive" className="mb-4">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-7">
                            {type === 'signup' && (
                                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
                                    <Input
                                        name="firstName"
                                        placeholder="First Name"
                                        className="col-span-1 h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base"
                                        required
                                    />
                                    <Input
                                        name="lastName"
                                        placeholder="Last Name"
                                        className="col-span-1 h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base"
                                        required
                                    />
                                </div>
                            )}

                            <Input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                className="h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base"
                                required
                            />

                            <div className="relative">
                                <Input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Password"
                                    minLength={8}
                                    className="h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base pr-10"
                                    required
                                />
                                <button
                                    type="button"
                                    className="absolute top-1/2 right-3 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                                            <line x1="1" y1="1" x2="23" y2="23"/>
                                        </svg> :
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                            <circle cx="12" cy="12" r="3"/>
                                        </svg>
                                    }
                                </button>
                            </div>

                            {type === 'signup' && (
                                <>                
                                    <Input
                                        name="highSchool"
                                        placeholder="High School Name"
                                        className="h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base"
                                        required
                                    />

                                    <Select name="graduationYear" required>
                                        <SelectTrigger className="h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base">
                                            <SelectValue placeholder="Graduation Year"></SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[0, 1, 2, 3].map(offset => (
                                                <SelectItem
                                                    key={currentYear + offset}
                                                    value={(currentYear + offset).toString()}
                                                >
                                                    {currentYear + offset}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </>
                            )}

                            <Button 
                                type="submit" 
                                className="w-full h-10 md:h-11 lg:h-12 xl:h-14 text-sm md:text-base lg:text-base" 
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : (type === 'login' ? 'Login' : 'Sign Up')}
                            </Button>

                            <div className="text-center text-xs sm:text-sm md:text-base lg:text-base text-gray-600 mt-4">
                                {type === 'login' ? (
                                    <>
                                        <div className="flex flex-col space-y-2">
                                            <div>
                                                Don't have an account?{' '}
                                                <Link href="/signup" className="text-primary font-medium hover:underline">
                                                    Sign up
                                                </Link>
                                            </div>
                                            
                                            {/* Conditionally show forgot password link */}
                                            {showForgotPassword && (
                                                <div>
                                                    <Link href="/forgot-password" className="text-primary font-medium hover:underline">
                                                        Forgot password?
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        Already have an account?{' '}
                                        <Link href="/login" className="text-primary font-medium hover:underline">
                                            Login
                                        </Link>
                                    </>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Footer */}
            <footer className="py-4 text-center text-xs sm:text-sm text-gray-500">
                <p>© {new Date().getFullYear()} Collegiate. All rights reserved.</p>
            </footer>
        </div>
    );
}