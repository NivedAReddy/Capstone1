export interface Location {
  lat?: number;
  lon?: number;
}

export interface MinorityServing {
  historically_black?: number;
  predominantly_black?: number;
  annh?: number;
  tribal?: number;
  aanipi?: number;
  hispanic?: number;
  nant?: number;
}

export interface RaceEthnicity {
  white?: number;
  black?: number;
  hispanic?: number;
  asian?: number;
  aian?: number;
  nhpi?: number;
  two_or_more?: number;
  non_resident_alien?: number;
  unknown?: number;
}

export interface Demographics {
  race_ethnicity?: RaceEthnicity;
}

export interface Student {
  size?: number;
  demographics?: Demographics;
}

export interface Tuition {
  in_state?: number;
  out_of_state?: number;
}

export interface RoomBoard {
  oncampus?: number;
}

export interface OtherExpense {
  oncampus?: number;
}

export interface Cost {
  tuition?: Tuition;
  booksupply?: number;
  roomboard?: RoomBoard;
  otherexpense?: OtherExpense;
}

export interface ACTPercentile {
  cumulative?: number;
}

export interface SATPercentile {
  critical_reading?: number;
  math?: number;
  writing?: number;
}

export interface ACTScores {
  percentile_25?: ACTPercentile;
  percentile_75?: ACTPercentile;
}

export interface SATScores {
  percentile_25?: SATPercentile;
  percentile_75?: SATPercentile;
}

export interface AdmissionRate {
  overall?: number;
}

export interface Admissions {
  act_scores?: ACTScores;
  sat_scores?: SATScores;
  admission_rate?: AdmissionRate;
}

export interface School {
  city?: string;
  state?: string;
  name?: string;
  school_url?: string;
  region_id?: number;
  minority_serving?: MinorityServing;
  men_only?: number;
  women_only?: number;
  online_only?: number;
}

export interface Latest {
  school?: School;
  student?: Student;
  cost?: Cost;
  admissions?: Admissions;
}

export interface College {
  id: number;
  latest?: Latest;
  location?: Location;
}

export interface APIResponse {
  metadata: Record<string, any>;
  results: College[];
}
