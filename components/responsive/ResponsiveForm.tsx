'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface ResponsiveFormProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  submitText: string;
  isLoading?: boolean;
  error?: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  icon?: React.ReactNode;
  className?: string;
}

export function ResponsiveForm({
  title,
  subtitle,
  children,
  submitText,
  isLoading = false,
  error,
  onSubmit,
  icon,
  className = '',
}: ResponsiveFormProps) {
  const [mounted, setMounted] = useState(false);

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Skeleton loader during SSR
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
    <Card className={`shadow-sm border-gray-100 ${className}`}>
      <CardContent className="p-6 space-y-6">
        {/* Form Header */}
        <div className="text-center space-y-4">
          {icon && <div className="flex justify-center mb-4">{icon}</div>}
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>

        {/* Error Message */}
        {error && (
          <Alert variant="destructive" className="text-sm">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-4">
          {children}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </span>
            ) : submitText}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}