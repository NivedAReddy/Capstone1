'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuthForm } from '@/app/features/auth/hooks/useAuthForm';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EyeIcon, EyeOffIcon, ArrowLeft } from 'lucide-react';
import { ResponsiveForm } from '@/components/responsive/ResponsiveForm';
import PageBackground from '@/app/components/PageBackground';

interface AuthPageProps {
    type: 'login' | 'signup';
    title: string;
    subtitle: string;
    bgColor: string;
}

export default function AuthPage({ type, title, subtitle, bgColor }: AuthPageProps) {
    const { error, loading, handleSubmit } = useAuthForm(type);
    const [showPassword, setShowPassword] = useState(false);
    const currentYear = new Date().getFullYear();

    return (
        <div className="min-h-screen flex flex-col">
            {/* Background Elements */}
            <div className="fixed inset-0 overflow-hidden -z-10">
                <PageBackground />
            </div>

            {/* Header */}
            <header className="w-full pt-4 sm:pt-8 px-4 z-10">
                <div className="max-w-lg mx-auto">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <svg
                                className="w-8 h-8 text-primary"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M21 10L12 5L3 10L12 15L21 10Z" />
                                <path d="M21 16L12 21L3 16" />
                            </svg>
                            <h1 className="font-semibold text-2xl text-primary">
                                Collegiate
                            </h1>
                        </Link>
                        
                        <Link href="/" className="text-gray-600 hover:text-gray-800">
                            <Button variant="ghost" size="sm" className="gap-2">
                                <ArrowLeft size={16} />
                                <span className="hidden sm:inline">Back to Home</span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
                <div className="w-full max-w-md mx-auto relative z-10">
                    <ResponsiveForm
                        title={title}
                        subtitle={subtitle}
                        submitText={type === 'login' ? 'Login' : 'Sign Up'}
                        isLoading={loading}
                        error={error}
                        onSubmit={handleSubmit}
                        icon={
                            <div className={`w-16 h-16 rounded-full ${bgColor} flex items-center justify-center mb-4`}>
                                <svg
                                    className="w-8 h-8 text-white"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    {type === 'login' ? (
                                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3" />
                                    ) : (
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                                    )}
                                </svg>
                            </div>
                        }
                        className="bg-white backdrop-blur-sm bg-opacity-95"
                    >
                        {type === 'signup' && (
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    name="firstName"
                                    placeholder="First Name"
                                    className="col-span-1"
                                    required
                                />
                                <Input
                                    name="lastName"
                                    placeholder="Last Name"
                                    className="col-span-1"
                                    required
                                />
                            </div>
                        )}

                        <Input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            required
                        />

                        <div className="relative">
                            <Input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Password"
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="absolute top-1/2 right-3 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 
                                    <EyeOffIcon className="h-4 w-4" /> :
                                    <EyeIcon className="h-4 w-4" /> 
                                }
                            </button>
                        </div>

                        {type === 'signup' && (
                            <>                
                                <Input
                                    name="highSchool"
                                    placeholder="High School Name"
                                    required
                                />

                                <Select name="graduationYear" required>
                                    <SelectTrigger>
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

                        <div className="mt-6 text-center text-sm text-gray-600">
                            {type === 'login' ? (
                                <>
                                    Don't have an account?{' '}
                                    <Link href="/signup" className="text-primary font-medium hover:underline">
                                        Sign up
                                    </Link>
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
                    </ResponsiveForm>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-4 text-center text-sm text-gray-500 relative z-10">
                <p>© {new Date().getFullYear()} Collegiate. All rights reserved.</p>
            </footer>
        </div>
    );
}
