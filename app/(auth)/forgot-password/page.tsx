'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // Get the current origin
            const redirectUrl = `${window.location.origin}/reset-password`;
            
            // Check if we're on localhost and apply special handling
            // This helps with development testing
            if (window.location.hostname === 'localhost') {
                console.log('Localhost detected for password reset');
            }
            
            // Try to create a password reset for the user
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: redirectUrl
            });

            if (error) throw error;
            setSuccess(true);
        } catch (error: unknown) {
		  if (error instanceof Error) {
			setError(error.message || 'An error occurred while sending the reset email');
		  } else {
			setError('An unknown error occurred.');
		  }
        } finally {
            setIsLoading(false);
        }
    };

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

                        <Link href="/login">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10 gap-2"
                            >
                                <ArrowLeft size={16} />
                                <span>Back to Login</span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
                <Card className="w-full max-w-md mx-auto shadow-lg">
                    <CardHeader className="text-center pb-6">
                        <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-800">
                            Reset Your Password
                        </CardTitle>
                        <CardDescription className="text-sm sm:text-base text-gray-600 mt-2">
                            Enter your email and we&apos;ll send you a link to reset your password
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 px-4 sm:px-6 pb-6">
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        {success ? (
                            <div className="space-y-4">
                                <Alert>
                                    <AlertDescription>
                                        Check your email for the password reset link. If an account exists with this email, 
                                        you&apos;ll receive instructions on how to reset your password shortly.
                                    </AlertDescription>
                                </Alert>
                                <div className="text-center mt-4">
                                    <Link href="/login">
                                        <Button variant="outline" className="w-full">
                                            Return to Login
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email address"
                                        className="h-12"
                                        required
                                    />
                                    <p className="text-xs text-gray-500">
                                        Enter the email address you used to register
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12"
                                    disabled={isLoading || !email}
                                >
                                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                                </Button>

                                <div className="text-center text-sm text-gray-600 mt-4">
                                    Remember your password?{' '}
                                    <Link href="/login" className="text-primary font-medium hover:underline">
                                        Log in
                                    </Link>
                                </div>
                            </form>
                        )}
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