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
      setUploadError(null);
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
          <CardContent className="space-y-6">
            {/* What we analyze section */}
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold text-sm mb-3">What our AI analyzes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Content relevance and impact
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Structure and formatting
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Skills and experience clarity
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  ATS compatibility
                </div>
              </div>
            </div>

            {/* File upload section */}
            <div className="space-y-3">
              <Label htmlFor="resume-upload" className="font-semibold">
                Upload Your Resume <span className="text-red-500">*</span>
              </Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                <input 
                  id="resume-upload"
                  type="file" 
                  accept=".txt,.pdf,.doc,.docx" 
                  onChange={handleFileChange} 
                  className="hidden"
                />
                <label 
                  htmlFor="resume-upload" 
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-primary font-medium">Choose a file</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    PDF, DOC, DOCX, or TXT (max 10MB)
                  </div>
                </label>
              </div>
              
              {selectedFile && (
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{selectedFile.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedFile(null)}
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>

            {/* Tips section */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-sm text-blue-900 mb-2">💡 Tips for better feedback:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Ensure your resume is well-formatted and readable</li>
                <li>• Include relevant work experience and skills</li>
                <li>• Use a standard resume format (PDF preferred)</li>
              </ul>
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
