export interface EssayGrade {
  score: number;
  summary: string;
  rubric_scores: {
    [key: string]: {
      score: number;
      reason: string;
    };
  };
  strengths: string[];
  weaknesses: string[];
  priority_fixes: Array<{
    issue: string;
    why_it_matters: string;
    how_to_fix: string;
    before_example: string;
    after_example: string;
  }>;
  meta: {
    word_count: number;
    char_count: number;
  };
}