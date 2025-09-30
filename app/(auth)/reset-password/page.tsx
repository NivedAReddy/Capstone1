'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const establishSessionFromUrl = async () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.substring(1));
      const access_token = params.get('access_token');
      const type = params.get('type');

      if (!access_token || type !== 'recovery') {
        setError('Invalid recovery link.');
        setSessionChecked(true);
        return;
      }

      try {
        // Supabase automatically picks up hash if detectSessionInUrl is true
        // So here we confirm session exists
        const { data, error } = await supabase.auth.getSession();

        if (!data.session || error) {
          setError('Session could not be established from recovery link.');
        } else {
          console.log('Session established via recovery link:', data.session);
        }
      } catch {
		setSessionChecked(true);
      }
    };

    establishSessionFromUrl();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) throw updateError;

      setSuccess(true);
      setTimeout(() => router.push('/login'), 3000);
    } catch (error: unknown) {
	  if (error instanceof Error) {
		console.error('Password reset error:', error);
		setError(error.message || 'An error occurred while resetting your password');
	  } else {
		setError('An unknown error occurred.');
	  }
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (!sessionChecked) return <p className="text-sm text-center">Validating reset link...</p>;

    if (error) {
      return (
        <div className="space-y-4">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <div className="text-center mt-4">
            <Link href="/forgot-password">
              <Button className="w-full">Request New Reset Link</Button>
            </Link>
          </div>
        </div>
      );
    }

    if (success) {
      return (
        <div className="space-y-4">
          <Alert>
            <AlertDescription>
              Your password has been reset successfully. Redirecting to login...
            </AlertDescription>
          </Alert>
        </div>
      );
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password"
              className="h-12 pr-10"
              required
            />
            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2 p-1"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="relative">
            <Input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="h-12 pr-10"
              required
            />
            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2 p-1"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <p className="text-xs text-gray-500">Password must be at least 8 characters long</p>
        </div>

        <Button type="submit" className="w-full h-12" disabled={isLoading}>
          {isLoading ? 'Resetting...' : 'Reset Password'}
        </Button>
      </form>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <header className="w-full bg-primary shadow-md">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
              <svg className="w-7 h-7 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10L12 5L3 10L12 15L21 10Z" />
                <path d="M21 16L12 21L3 16" />
              </svg>
              <h1 className="font-semibold text-xl sm:text-2xl text-primary-foreground tracking-tight">Collegiate</h1>
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-primary-foreground gap-2">
                <ArrowLeft size={16} />
                <span>Back to Login</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md mx-auto shadow-lg">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-800">Create New Password</CardTitle>
            <CardDescription className="text-sm sm:text-base text-gray-600 mt-2">
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-4 sm:px-6 pb-6">{renderContent()}</CardContent>
        </Card>
      </div>

      <footer className="py-4 text-center text-xs sm:text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Collegiate. All rights reserved.</p>
      </footer>
    </div>
  );
}
