'use client';

import { useState, useEffect } from "react";
import { ResponsiveHeader } from "@/components/responsive/ResponsiveHeader";
import { ChatBox } from "@/components/ui/chatbox";

interface NavLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

interface ResponsivePageProps {
  children: React.ReactNode;
  pageTitle: string;
  navLinks: NavLinkProps[];
  headerChildren?: React.ReactNode;
  showChatBox?: boolean;
  mobileFilterButton?: React.ReactNode;
  sidebar?: React.ReactNode;
}

export function ResponsivePageLayout({
  children,
  pageTitle,
  navLinks,
  headerChildren,
  showChatBox = true,
  mobileFilterButton,
  sidebar
}: ResponsivePageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] relative">
      {/* Header */}
      <ResponsiveHeader pageTitle={pageTitle} navLinks={navLinks}>
        {headerChildren}
      </ResponsiveHeader>

      {/* Main Layout */}
      <div className="flex-1 flex lg:flex-row flex-col gap-4 p-4">
        {/* Sidebar for filters */}
        {sidebar && (
          <div className="hidden lg:block w-[400px] flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto">
            {sidebar}
          </div>
        )}

        {/* Mobile filter button */}
        {mobileFilterButton && (
          <div className="lg:hidden mb-4">{mobileFilterButton}</div>
        )}

        {/* Main content */}
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Chat Box */}
      {showChatBox && mounted && <ChatBox />}
    </div>
  );
}
