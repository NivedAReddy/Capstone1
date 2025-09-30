// Profile related types
export interface StudentProfile {
  id?: string;
  full_name?: string | null;
  age?: number | null;
  gender?: string | null;
  school?: string | null;
  graduation_year?: number | null;
  gpa?: number | null;
  rank?: number | null;
  sat_score?: number | null;
  act_score?: number | null;
}

export interface Award {
  id?: string;
  user_id?: string;
  name: string;
  level?: string | null;
}

export interface Extracurricular {
  id?: string;
  user_id?: string;
  activity: string;
  role?: string | null;
}

// Initial form state for each section
export const initialProfileState: StudentProfile = {
  full_name: '',
  age: null,
  gender: '',
  school: '',
  graduation_year: null,
  gpa: null,
  rank: null,
  sat_score: null,
  act_score: null
};