'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';

export default function EssayGuidance() {
  const [responses, setResponses] = useState({
    aboutYourself: '',
    uniqueQuality: '',
    storyAboutLovedOne: '',
    collegeInfo: '',
  });

  const [outline, setOutline] = useState<{ aiOutline: string } | null>(null);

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
    try {
      const response = await fetch('http://localhost:5000/api/openai/generate-outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(responses),
      });
      if (!response.ok) throw new Error('Error generating outline');
      const data = await response.json();
      setOutline(data.outline);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ResponsivePageLayout
      pageTitle="Essay Guidance"
      navLinks={navLinks}
      headerChildren={<div className="ml-2"><ProfileDropdown /></div>}
    >
      <div className="space-y-6">
        <p>Answer the questions below to get guidance for your personal statement!</p>

        <div className="space-y-4 max-w-xl mx-auto">
          {['aboutYourself', 'uniqueQuality', 'storyAboutLovedOne', 'collegeInfo'].map((field, index) => (
            <div key={index}>
              <label className="font-semibold block mb-1 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
              <Input name={field} value={responses[field as keyof typeof responses]} onChange={handleInputChange} />
            </div>
          ))}

          <Button onClick={handleSubmit}>Generate Outline</Button>

          {outline && (
            <div className="mt-6 border rounded p-4">
              <h2 className="font-semibold text-xl mb-2">AI Generated Outline:</h2>
              <pre className="whitespace-pre-wrap">{outline.aiOutline}</pre>
            </div>
          )}
        </div>
      </div>
    </ResponsivePageLayout>
  );
}
