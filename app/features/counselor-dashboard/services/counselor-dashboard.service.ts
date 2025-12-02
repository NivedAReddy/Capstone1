// Service functions for counselor dashboard
import { Student, DashboardStats } from '../counselor-dashboard.types';

/**
 * Calculate dashboard statistics from student data
 * @param students - Array of student objects
 * @returns DashboardStats object with calculated metrics
 */
export const getDashboardStats = (students: Student[]): DashboardStats => {
  const totalStudents = students.length;
  const juniors = students.filter((s) => s.grade === 'Junior').length;
  const seniors = students.filter((s) => s.grade === 'Senior').length;
  
  const notStarted = students.filter((s) => s.applicationStatus === 'Not Started').length;
  const inProgress = students.filter((s) => s.applicationStatus === 'In Progress').length;
  const submitted = students.filter((s) => s.applicationStatus === 'Submitted').length;
  
  const avgEssays = (
    students.reduce((sum, s) => sum + s.essaysCompleted, 0) / totalStudents
  ).toFixed(1);
  
  const avgColleges = (
    students.reduce((sum, s) => sum + s.collegesSaved, 0) / totalStudents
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
