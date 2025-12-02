// Type definitions for counselor dashboard

export interface Student {
  id: string;
  name: string;
  email: string;
  grade: 'Junior' | 'Senior';
  collegesSaved: number;
  essaysCompleted: number;
  totalEssays: number;
  applicationStatus: 'Not Started' | 'In Progress' | 'Submitted';
  lastActive: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  description: string;
}

export interface Checklist {
  id: string;
  title: string;
  description: string;
  items: ChecklistItem[];
  assignedStudents: number;
}

export interface Document {
  id: string;
  title: string;
  category: 'Essays' | 'Testing' | 'Financial Aid' | 'General';
  fileType: 'PDF' | 'DOC' | 'XLSX' | 'Link';
  size: string;
  uploadedAt: string;
}

export interface DashboardStats {
  totalStudents: number;
  juniors: number;
  seniors: number;
  notStarted: number;
  inProgress: number;
  submitted: number;
  avgEssays: string;
  avgColleges: string;
}
