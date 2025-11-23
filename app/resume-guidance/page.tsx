'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/search', label: 'Search' },
  { href: '/essay-guidance', label: 'Essay' },
  { href: '/resume-service', label: 'Resume', isActive: true },
];

export default function ResumeService() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert('Please select a file.');

    const formData = new FormData();
    formData.append('resume', selectedFile);

    try {
      const response = await fetch(`${API_URL}/api/openai/upload-resume`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Error uploading resume.');

      const data = await response.json();
      setFeedback(data.feedback);
    } catch (error) {
      console.error(error);
      alert('An error occurred while uploading the resume.');
    }
  };

  return (
    <ResponsivePageLayout
      pageTitle="Resume Feedback"
      navLinks={navLinks}
      headerChildren={<div className="ml-2"><ProfileDropdown /></div>}
    >
      <div className="space-y-6 max-w-xl mx-auto">
        <p>Upload your resume to receive feedback!</p>
        <input type="file" accept=".txt,.pdf,.doc,.docx" onChange={handleFileChange} className="mb-2" />
        <Button onClick={handleUpload}>Get Feedback</Button>
        {feedback && (
          <div className="mt-6 border rounded p-4">
            <h2 className="text-xl font-semibold">Feedback:</h2>
            <pre className="whitespace-pre-wrap">{feedback}</pre>
          </div>
        )}
      </div>
    </ResponsivePageLayout>
  );
}
