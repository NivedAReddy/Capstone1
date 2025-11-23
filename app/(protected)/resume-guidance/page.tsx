'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import ReactMarkdown from 'react-markdown';
import { useNavigation } from '@/lib/navigation';

export default function ResumeService() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const navLinks = useNavigation();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Please select a file.');
      return;
    }

    setIsLoading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append('resume', selectedFile);

    try {
      const response = await fetch(`${API_URL}/api/openai/upload-resume`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Error uploading resume: ${response.status}`);
      }

      const data = await response.json();
      setFeedback(data.feedback);
    } catch (error) {
      console.error(error);
      setUploadError(error instanceof Error ? error.message : 'An error occurred while uploading the resume.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ResponsivePageLayout
      pageTitle="Resume Feedback"
      navLinks={navLinks}
      headerChildren={<div className="ml-2"><ProfileDropdown /></div>}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Resume Feedback</CardTitle>
            <CardDescription>
              Upload your resume to receive detailed AI-powered feedback on content, structure, and clarity.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="resume-upload" className="font-semibold">
                Upload Resume <span className="text-red-500">*</span>
              </Label>
              <input 
                id="resume-upload"
                type="file" 
                accept=".txt,.pdf,.doc,.docx" 
                onChange={handleFileChange} 
                className="block w-full text-sm text-muted-foreground
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-medium
                  file:bg-primary file:text-primary-foreground
                  hover:file:bg-primary/90
                  file:cursor-pointer cursor-pointer"
              />
              {selectedFile && (
                <div className="text-sm text-muted-foreground">
                  Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                </div>
              )}
            </div>

            {uploadError && (
              <div className="text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                {uploadError}
              </div>
            )}

            <Button 
              onClick={handleUpload} 
              disabled={isLoading || !selectedFile}
              className="w-full"
            >
              {isLoading ? 'Analyzing Resume...' : 'Get Feedback'}
            </Button>
          </CardContent>
        </Card>

        {feedback && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI Feedback</CardTitle>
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
                  {feedback}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ResponsivePageLayout>
  );
}
