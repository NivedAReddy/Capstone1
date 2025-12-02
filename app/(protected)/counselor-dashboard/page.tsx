'use client';

import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { useNavigation } from '@/lib/navigation';
import { getDashboardStats } from '@/app/features/counselor-dashboard/services/counselor-dashboard.service';
import { mockStudents, mockChecklists, mockDocuments } from '@/app/features/counselor-dashboard/data/mock-data';
import { DashboardStats } from '@/app/features/counselor-dashboard/components/DashboardStats';
import { StudentProgressTracker } from '@/app/features/counselor-dashboard/components/StudentProgressTracker';
import { MilestoneChecklists } from '@/app/features/counselor-dashboard/components/MilestoneChecklists';
import { DocumentLibrary } from '@/app/features/counselor-dashboard/components/DocumentLibrary';

export default function CounselorDashboard() {
  const navLinks = useNavigation();
  const stats = getDashboardStats(mockStudents);

  return (
    <ResponsivePageLayout
      pageTitle="Counselor Dashboard"
      navLinks={navLinks}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Counselor Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage and track student progress through the college application process
          </p>
        </div>

        {/* Stats Overview */}
        <DashboardStats stats={stats} />

        {/* Student Progress Tracker */}
        <StudentProgressTracker students={mockStudents} />

        {/* Milestone Checklists */}
        <MilestoneChecklists checklists={mockChecklists} />

        {/* Document Library */}
        <DocumentLibrary documents={mockDocuments} />
      </div>
    </ResponsivePageLayout>
  );
}
