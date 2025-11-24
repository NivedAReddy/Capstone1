// Mock data for counselor dashboard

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

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Emma Rodriguez',
    email: 'emma.r@email.com',
    grade: 'Senior',
    collegesSaved: 8,
    essaysCompleted: 4,
    totalEssays: 5,
    applicationStatus: 'In Progress',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'James Chen',
    email: 'james.c@email.com',
    grade: 'Senior',
    collegesSaved: 12,
    essaysCompleted: 5,
    totalEssays: 5,
    applicationStatus: 'Submitted',
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Sophia Williams',
    email: 'sophia.w@email.com',
    grade: 'Junior',
    collegesSaved: 5,
    essaysCompleted: 0,
    totalEssays: 3,
    applicationStatus: 'Not Started',
    lastActive: '3 hours ago',
  },
  {
    id: '4',
    name: 'Michael Johnson',
    email: 'michael.j@email.com',
    grade: 'Senior',
    collegesSaved: 6,
    essaysCompleted: 3,
    totalEssays: 5,
    applicationStatus: 'In Progress',
    lastActive: '5 hours ago',
  },
  {
    id: '5',
    name: 'Olivia Martinez',
    email: 'olivia.m@email.com',
    grade: 'Senior',
    collegesSaved: 9,
    essaysCompleted: 5,
    totalEssays: 5,
    applicationStatus: 'Submitted',
    lastActive: '2 days ago',
  },
  {
    id: '6',
    name: 'Ethan Brown',
    email: 'ethan.b@email.com',
    grade: 'Junior',
    collegesSaved: 3,
    essaysCompleted: 1,
    totalEssays: 3,
    applicationStatus: 'Not Started',
    lastActive: '1 hour ago',
  },
  {
    id: '7',
    name: 'Ava Davis',
    email: 'ava.d@email.com',
    grade: 'Senior',
    collegesSaved: 7,
    essaysCompleted: 2,
    totalEssays: 5,
    applicationStatus: 'In Progress',
    lastActive: '4 hours ago',
  },
  {
    id: '8',
    name: 'Noah Garcia',
    email: 'noah.g@email.com',
    grade: 'Junior',
    collegesSaved: 4,
    essaysCompleted: 0,
    totalEssays: 3,
    applicationStatus: 'Not Started',
    lastActive: '6 hours ago',
  },
];

export const mockChecklists: Checklist[] = [
  {
    id: '1',
    title: 'Senior Year Essentials',
    description: 'Key milestones for college-bound seniors',
    assignedStudents: 5,
    items: [
      {
        id: '1-1',
        title: 'Finalize College List',
        completed: true,
        description: 'Narrow down to 8-12 schools (reach, match, safety)',
      },
      {
        id: '1-2',
        title: 'Complete Common Application',
        completed: true,
        description: 'Fill out all sections and activities list',
      },
      {
        id: '1-3',
        title: 'Write Personal Statement',
        completed: false,
        description: '650-word essay for Common App',
      },
      {
        id: '1-4',
        title: 'Request Recommendation Letters',
        completed: false,
        description: 'Ask 2 teachers and 1 counselor (at least 4 weeks ahead)',
      },
      {
        id: '1-5',
        title: 'Submit FAFSA',
        completed: false,
        description: 'Complete by priority deadlines for financial aid',
      },
      {
        id: '1-6',
        title: 'Apply for Scholarships',
        completed: false,
        description: 'Research and apply to at least 5 scholarships',
      },
      {
        id: '1-7',
        title: 'Complete CSS Profile',
        completed: false,
        description: 'For schools requiring additional financial aid info',
      },
    ],
  },
  {
    id: '2',
    title: 'Junior Year Prep',
    description: 'Getting ready for the application process',
    assignedStudents: 3,
    items: [
      {
        id: '2-1',
        title: 'Take SAT/ACT',
        completed: true,
        description: 'Complete first official test by spring',
      },
      {
        id: '2-2',
        title: 'Research Colleges',
        completed: true,
        description: 'Create initial list of 20-30 schools',
      },
      {
        id: '2-3',
        title: 'Attend College Fairs',
        completed: false,
        description: 'Meet reps and collect information',
      },
      {
        id: '2-4',
        title: 'Schedule Campus Visits',
        completed: false,
        description: 'Visit top choice schools during spring break',
      },
      {
        id: '2-5',
        title: 'Build Teacher Relationships',
        completed: false,
        description: 'Connect with potential recommenders',
      },
      {
        id: '2-6',
        title: 'Start Essay Brainstorming',
        completed: false,
        description: 'Reflect on experiences and topics',
      },
    ],
  },
  {
    id: '3',
    title: 'Testing Timeline',
    description: 'SAT/ACT preparation and scheduling',
    assignedStudents: 8,
    items: [
      {
        id: '3-1',
        title: 'Register for SAT/ACT',
        completed: true,
        description: 'Sign up at least 1 month before test date',
      },
      {
        id: '3-2',
        title: 'Take SAT Subject Tests',
        completed: false,
        description: 'If required by target schools',
      },
      {
        id: '3-3',
        title: 'Plan Test Retakes',
        completed: false,
        description: 'Schedule second attempt if needed',
      },
      {
        id: '3-4',
        title: 'Send Official Scores',
        completed: false,
        description: 'Use free score sends or order later',
      },
    ],
  },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Common App Essay Prompts 2024-2025',
    category: 'Essays',
    fileType: 'PDF',
    size: '245 KB',
    uploadedAt: '2024-11-20',
  },
  {
    id: '2',
    title: 'UC Personal Insight Questions Guide',
    category: 'Essays',
    fileType: 'PDF',
    size: '1.2 MB',
    uploadedAt: '2024-11-18',
  },
  {
    id: '3',
    title: 'SAT Registration Deadlines',
    category: 'Testing',
    fileType: 'XLSX',
    size: '18 KB',
    uploadedAt: '2024-11-15',
  },
  {
    id: '4',
    title: 'FAFSA Step-by-Step Tutorial',
    category: 'Financial Aid',
    fileType: 'PDF',
    size: '3.5 MB',
    uploadedAt: '2024-11-10',
  },
  {
    id: '5',
    title: 'CSS Profile Guide',
    category: 'Financial Aid',
    fileType: 'PDF',
    size: '2.1 MB',
    uploadedAt: '2024-11-10',
  },
  {
    id: '6',
    title: 'Arizona State Scholarship Database',
    category: 'Financial Aid',
    fileType: 'Link',
    size: 'N/A',
    uploadedAt: '2024-11-08',
  },
  {
    id: '7',
    title: 'College Application Timeline',
    category: 'General',
    fileType: 'PDF',
    size: '890 KB',
    uploadedAt: '2024-11-05',
  },
  {
    id: '8',
    title: 'How to Request Recommendation Letters',
    category: 'General',
    fileType: 'DOC',
    size: '156 KB',
    uploadedAt: '2024-11-01',
  },
];

// Helper function to calculate dashboard stats
export const getDashboardStats = () => {
  const totalStudents = mockStudents.length;
  const juniors = mockStudents.filter((s) => s.grade === 'Junior').length;
  const seniors = mockStudents.filter((s) => s.grade === 'Senior').length;
  
  const notStarted = mockStudents.filter((s) => s.applicationStatus === 'Not Started').length;
  const inProgress = mockStudents.filter((s) => s.applicationStatus === 'In Progress').length;
  const submitted = mockStudents.filter((s) => s.applicationStatus === 'Submitted').length;
  
  const avgEssays = (
    mockStudents.reduce((sum, s) => sum + s.essaysCompleted, 0) / totalStudents
  ).toFixed(1);
  
  const avgColleges = (
    mockStudents.reduce((sum, s) => sum + s.collegesSaved, 0) / totalStudents
  ).toFixed(1);

  return {
    totalStudents,
    juniors,
    seniors,
    notStarted,
    inProgress,
    submitted,
    avgEssays,
    avgColleges,
  };
};
