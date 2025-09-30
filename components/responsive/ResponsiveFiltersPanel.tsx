'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Filter, RefreshCcw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useFilters } from '@/app/features/search/store/filters.context';
import { FiltersPanel } from '@/app/features/search/components/Filters';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

let motionDiv = 'div';
let AnimatePresenceWrapper = ({ children }: { children: React.ReactNode }) => <>{children}</>;

try {
  // Attempt dynamic import of framer-motion
  const framer = require('framer-motion');
  motionDiv = framer.motion.div;
  AnimatePresenceWrapper = framer.AnimatePresence;
} catch (e) {
  console.warn('Framer Motion not found, falling back to plain <div>');
}

interface ResponsiveFiltersPanelProps {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  onClose?: () => void;
  isOpen?: boolean;
  variant?: 'desktop' | 'mobile';
}

export function ResponsiveFiltersPanel({
  title = 'Filters',
  description = 'Refine your search',
  onClose,
  isOpen = true,
  variant = 'desktop',
}: ResponsiveFiltersPanelProps) {
  const { resetFilters } = useFilters();

  // Lock background scroll on mobile overlay
  useEffect(() => {
    if (variant === 'mobile' && isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [variant, isOpen]);

  // Auto-focus first input when panel opens on mobile
  useEffect(() => {
    if (variant === 'mobile' && isOpen) {
      const timer = setTimeout(() => {
        const input = document.querySelector('input');
        input?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [variant, isOpen]);

  if (variant === 'desktop') {
    return (
      <Card className="w-full h-full border-0 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-semibold">{title}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                {description}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (confirm('Are you sure you want to reset all filters?')) {
                  resetFilters();
                }
              }}
              className="h-8 px-2 text-xs font-medium text-primary hover:bg-primary/5"
            >
              <RefreshCcw className="w-3.5 h-3.5 mr-1" />
              Reset
            </Button>
          </div>
          <Separator className="mt-2" />
        </CardHeader>

        <CardContent className="p-0">
          <ScrollArea className="h-[calc(100vh-12.5rem)] px-4 py-2">
            <FiltersPanel />
          </ScrollArea>
        </CardContent>
      </Card>
    );
  }

  if (variant === 'mobile' && isOpen) {
    const MotionDiv = motionDiv as any;
    const Animate = AnimatePresenceWrapper as any;

    return (
      <Animate>
        <MotionDiv
          key="mobile-filter-panel"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.2 }}
          className="fixed top-0 left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto flex flex-col p-4 pt-[4rem]"
        >
          {/* Optional header section retained */}
          <div className="w-full max-w-md bg-white rounded-lg shadow-xl mx-auto flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-6 w-6" />
              </Button>
            </div>

            <div className="p-4 space-y-6 max-h-[70vh] overflow-y-auto">
              <FiltersPanel />
            </div>

            <div className="sticky bottom-0 bg-white pt-4 pb-4 border-t flex gap-2 p-4">
              <Button
                variant="outline"
                className="flex-1 flex items-center justify-center gap-2"
                onClick={() => {
                  if (confirm('Are you sure you want to reset all filters?')) {
                    resetFilters();
                  }
                }}
              >
                <RefreshCcw className="h-4 w-4" />
                Reset Filters
              </Button>
              <Button className="flex-1" onClick={onClose}>
                Apply Filters
              </Button>
            </div>
          </div>
        </MotionDiv>
      </Animate>
    );
  }

  return null;
}

export function MobileFilterToggle({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="outline"
      className="w-full flex items-center justify-center gap-2 lg:hidden"
      onClick={onClick}
    >
      <Filter className="h-4 w-4" />
      <span>Show Filters</span>
    </Button>
  );
}
