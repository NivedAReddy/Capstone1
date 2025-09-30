'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

interface ResponsiveHeaderProps {
  pageTitle: string;
  navLinks: NavLinkProps[];
  children?: React.ReactNode;
}

export function ResponsiveHeader({ pageTitle, navLinks, children }: ResponsiveHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);

  if (!mounted) {
    return (
      <header className="w-full backdrop-blur-md bg-primary/70 shadow-md">
        <div className="h-20 flex items-center justify-between px-4 sm:px-6 lg:px-12">
          <div className="w-24 h-8 bg-primary-foreground/20 rounded" />
          <div className="h-6 w-20 bg-primary-foreground/20 rounded hidden md:block" />
          <div className="h-8 w-8 bg-primary-foreground/20 rounded md:hidden" />
        </div>
      </header>
    );
  }

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-lg bg-primary/70 shadow-md transition-all duration-300">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 transition-all duration-300">
          {/* Brand */}
          <Link href="/" className="flex items-center space-x-3">
            <svg
              className="w-8 h-8 lg:w-10 lg:h-10 text-primary-foreground"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 10L12 5L3 10L12 15L21 10Z" />
              <path d="M21 16L12 21L3 16" />
            </svg>
            <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary-foreground tracking-tight">
              Collegiate
            </span>
          </Link>

          {/* Page Title */}
          <h2 className="text-base sm:text-lg lg:text-2xl font-medium text-primary-foreground hidden lg:block">
            {pageTitle}
          </h2>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  className={`text-primary-foreground text-sm sm:text-base lg:text-lg transition-colors duration-200 ${
                    link.isActive ? "bg-primary-foreground/10" : "hover:bg-primary-foreground/10"
                  }`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
            {children}
          </nav>

          {/* Mobile Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-primary/90 backdrop-blur-sm border-t border-primary-foreground/10 mt-2 px-4 py-4 rounded-b-lg shadow-lg transition-all duration-300">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-left text-primary-foreground hover:bg-primary-foreground/10 ${
                      link.isActive ? "bg-primary-foreground/10" : ""
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              {children && (
                <div className="pt-3 border-t border-primary-foreground/10 mt-3">
                  {children}
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
