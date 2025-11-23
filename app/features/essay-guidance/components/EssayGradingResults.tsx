import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { EssayGrade } from '../types/essay-guidance.types';

interface EssayGradingResultsProps {
  essayGrade: EssayGrade;
}

export function EssayGradingResults({ essayGrade }: EssayGradingResultsProps) {
  const getRubricLabel = (key: string) => {
    const labels: { [key: string]: string } = {
      clarity_and_thesis: 'Clarity & Thesis',
      voice_and_authenticity: 'Voice & Authenticity',
      structure_and_flow: 'Structure & Flow',
      evidence_and_specificity: 'Evidence & Specificity',
      style_and_readability: 'Style & Readability',
      mechanics_and_grammar: 'Mechanics & Grammar',
      impact_and_memorability: 'Impact & Memorability'
    };
    return labels[key] || key;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return 'text-green-600';
    if (score >= 7) return 'text-blue-600';
    if (score >= 5.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Overall Score
            <span className={`text-3xl font-bold ${getScoreColor(essayGrade.score)}`}>
              {essayGrade.score.toFixed(1)}/10
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{essayGrade.summary}</p>
          <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
            <span>Words: {essayGrade.meta.word_count}</span>
            <span>Characters: {essayGrade.meta.char_count}</span>
          </div>
        </CardContent>
      </Card>

      {/* Rubric Scores */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Rubric Scores</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(essayGrade.rubric_scores).map(([key, score]) => (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium">{getRubricLabel(key)}</span>
                <span className={`font-bold ${getScoreColor(score.score)}`}>
                  {score.score.toFixed(1)}/10
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{score.reason}</p>
              <Separator />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Strengths */}
      <Card>
        <CardHeader>
          <CardTitle className="text-green-700">Strengths</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {essayGrade.strengths.map((strength, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span className="text-sm">{strength}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Areas for Improvement */}
      <Card>
        <CardHeader>
          <CardTitle className="text-amber-700">Areas for Improvement</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {essayGrade.weaknesses.map((weakness, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">!</span>
                <span className="text-sm">{weakness}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Priority Fixes */}
      {essayGrade.priority_fixes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-blue-700">Priority Fixes</CardTitle>
            <CardDescription>
              Actionable recommendations to improve your essay
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {essayGrade.priority_fixes.map((fix, index) => (
              <div key={index} className="space-y-3 border-l-4 border-blue-200 pl-4">
                <div>
                  <h4 className="font-semibold text-blue-800">{fix.issue}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{fix.why_it_matters}</p>
                </div>
                
                <div>
                  <span className="font-medium text-sm">How to fix:</span>
                  <p className="text-sm mt-1">{fix.how_to_fix}</p>
                </div>

                {fix.before_example && fix.after_example && (
                  <div className="space-y-2">
                    <div className="bg-red-50 border border-red-200 rounded p-3">
                      <span className="font-medium text-sm text-red-800">Before:</span>
                      <p className="text-sm mt-1 italic">"{fix.before_example}"</p>
                    </div>
                    
                    <div className="bg-green-50 border border-green-200 rounded p-3">
                      <span className="font-medium text-sm text-green-800">After:</span>
                      <p className="text-sm mt-1 italic">"{fix.after_example}"</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}