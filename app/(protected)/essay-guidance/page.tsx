'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import { EssayGrade } from '@/app/features/essay-guidance/types/essay-guidance.types';
import { EssayGradingResults } from '@/app/features/essay-guidance/components/EssayGradingResults';
import ReactMarkdown from 'react-markdown';

export default function EssayGuidance() {
  const [responses, setResponses] = useState({
    aboutYourself: '',
    uniqueQuality: '',
    storyAboutLovedOne: '',
    collegeInfo: '',
  });

  const [outline, setOutline] = useState<{ aiOutline: string } | null>(null);
  const [essay, setEssay] = useState('');
  const [essayContext, setEssayContext] = useState('');
  const [essayGrade, setEssayGrade] = useState<EssayGrade | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [gradingError, setGradingError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    { href: '/essay-guidance', label: 'Essay', isActive: true },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResponses((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/openai/generate-outline`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(responses),
      });
      if (!response.ok) throw new Error('Error generating outline');
      const data = await response.json();
      setOutline(data.outline);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEssayGrading = async () => {
    if (!essay.trim()) {
      setGradingError('Please enter an essay to grade');
      return;
    }

    setIsLoading(true);
    setGradingError(null);
    
    try {
      const response = await fetch(`${API_URL}/api/openai/grade-essay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          essay: essay.trim(),
          context: essayContext.trim() || undefined
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Error grading essay: ${response.status}`);
      }
      
      const data = await response.json();
      setEssayGrade(data);
    } catch (err) {
      console.error(err);
      setGradingError(err instanceof Error ? err.message : 'Failed to grade essay');
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <ResponsivePageLayout
      pageTitle="Essay Guidance"
      navLinks={navLinks}
      headerChildren={<div className="ml-2"><ProfileDropdown /></div>}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <Tabs defaultValue="outline" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="outline">Generate Outline</TabsTrigger>
            <TabsTrigger value="grade">Grade Essay</TabsTrigger>
          </TabsList>
          
          <TabsContent value="outline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Essay Outline Generator</CardTitle>
                <CardDescription>
                  Answer the questions below to get AI-generated guidance for your personal statement!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {['aboutYourself', 'uniqueQuality', 'storyAboutLovedOne', 'collegeInfo'].map((field, index) => {
                  const labels = {
                    aboutYourself: 'Tell us about yourself',
                    uniqueQuality: 'What makes you unique?',
                    storyAboutLovedOne: 'Share a story about someone you love',
                    collegeInfo: 'What should colleges know about you?'
                  };
                  return (
                    <div key={index} className="space-y-2">
                      <Label htmlFor={field} className="font-semibold">
                        {labels[field as keyof typeof labels]}
                      </Label>
                      <Input
                        id={field}
                        name={field}
                        value={responses[field as keyof typeof responses]}
                        onChange={handleInputChange}
                        placeholder={`Enter your response...`}
                      />
                    </div>
                  );
                })}

                <Button onClick={handleSubmit} disabled={isLoading} className="w-full">
                  {isLoading ? 'Generating...' : 'Generate Outline'}
                </Button>

                {outline && (
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle className="text-lg">AI Generated Outline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm max-w-none bg-muted p-4 rounded-lg">
                        <ReactMarkdown
                          components={{
                            h1: ({ children }) => <h1 className="text-lg font-semibold mb-2 text-foreground">{children}</h1>,
                            h2: ({ children }) => <h2 className="text-base font-semibold mb-2 text-foreground">{children}</h2>,
                            h3: ({ children }) => <h3 className="text-sm font-semibold mb-1 text-foreground">{children}</h3>,
                            p: ({ children }) => <p className="text-sm mb-2 text-foreground leading-relaxed">{children}</p>,
                            ul: ({ children }) => <ul className="text-sm mb-2 pl-4 space-y-1">{children}</ul>,
                            ol: ({ children }) => <ol className="text-sm mb-2 pl-4 space-y-1 list-decimal">{children}</ol>,
                            li: ({ children }) => <li className="text-foreground">{children}</li>,
                            strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
                            em: ({ children }) => <em className="italic text-foreground">{children}</em>,
                            code: ({ children }) => <code className="bg-background px-1 py-0.5 rounded text-xs font-mono">{children}</code>,
                            blockquote: ({ children }) => <blockquote className="border-l-2 border-border pl-3 italic text-muted-foreground">{children}</blockquote>,
                          }}
                        >
                          {outline.aiOutline}
                        </ReactMarkdown>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="grade" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Essay Grading & Feedback</CardTitle>
                <CardDescription>
                  Submit your essay to receive detailed AI-powered feedback and scoring based on college admissions criteria.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="essay-context" className="font-semibold">
                    Context (Optional)
                  </Label>
                  <Input
                    id="essay-context"
                    value={essayContext}
                    onChange={(e) => setEssayContext(e.target.value)}
                    placeholder="e.g., Common App prompt, specific school, word limit..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="essay" className="font-semibold">
                    Your Essay <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="essay"
                    value={essay}
                    onChange={(e) => setEssay(e.target.value)}
                    placeholder="Paste your essay here..."
                    rows={12}
                    className="resize-vertical"
                  />
                  <div className="text-sm text-muted-foreground">
                    Word count: {essay.split(/\s+/).filter(word => word.length > 0).length} | 
                    Character count: {essay.length}
                  </div>
                </div>

                {gradingError && (
                  <div className="text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                    {gradingError}
                  </div>
                )}

                <Button
                  onClick={handleEssayGrading}
                  disabled={isLoading || !essay.trim()}
                  className="w-full"
                >
                  {isLoading ? 'Grading Essay...' : 'Grade My Essay'}
                </Button>
              </CardContent>
            </Card>
            {essayGrade && <EssayGradingResults essayGrade={essayGrade} />}
          </TabsContent>
        </Tabs>
      </div>
    </ResponsivePageLayout>
  );
}
