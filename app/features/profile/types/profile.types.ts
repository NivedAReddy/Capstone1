export interface UserProfile {
  id: string;
  name: string;
  email: string;
  graduationYear: number;
  major?: string;
  minor?: string;
  gpa?: number;
  schoolName?: string;
  bio?: string;
  avatar?: string;
}

export interface AcademicInfo {
  major?: string;
  minor?: string;
  gpa?: number;
  graduationYear: number;
  schoolName?: string;
}