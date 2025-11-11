import { useState } from 'react';
import { UserProfile } from '../types/profile.types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { 
  User, 
  Mail, 
  School, 
  Calendar, 
  Award, 
  GraduationCap,
  FileText,
  Save,
  X
} from 'lucide-react';

interface ProfileEditProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onCancel: () => void;
}

export function ProfileEdit({ profile, onSave, onCancel }: ProfileEditProps) {
  const [formData, setFormData] = useState<UserProfile>(profile);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'graduationYear' || name === 'gpa'
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Edit Profile
          </h2>
          <p className="text-muted-foreground mt-1">
            Update your personal information and academic details
          </p>
        </div>
      </div>

      {/* Personal Information Card */}
      <Card className="p-6 border-l-4 border-l-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-semibold">Personal Information</h3>
        </div>

        <div className="space-y-5">
          <FormField
            icon={<User className="h-4 w-4" />}
            label="Full Name"
            required
          >
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="Enter your full name"
            />
          </FormField>

          <FormField
            icon={<Mail className="h-4 w-4" />}
            label="Email Address"
            required
          >
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="your.email@example.com"
            />
          </FormField>

          <FormField
            icon={<FileText className="h-4 w-4" />}
            label="Bio"
          >
            <textarea
              id="bio"
              name="bio"
              value={formData.bio || ''}
              onChange={handleChange}
              rows={4}
              className="input-field resize-none"
              placeholder="Tell us about yourself, your interests, and goals..."
            />
          </FormField>
        </div>
      </Card>

      {/* Academic Information Card */}
      <Card className="p-6 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
            <GraduationCap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold">Academic Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            icon={<School className="h-4 w-4" />}
            label="School Name"
          >
            <input
              id="schoolName"
              name="schoolName"
              type="text"
              value={formData.schoolName || ''}
              onChange={handleChange}
              className="input-field"
              placeholder="Your school or university"
            />
          </FormField>

          <FormField
            icon={<Calendar className="h-4 w-4" />}
            label="Graduation Year"
            required
          >
            <input
              id="graduationYear"
              name="graduationYear"
              type="number"
              value={formData.graduationYear}
              onChange={handleChange}
              required
              min="2020"
              max="2040"
              className="input-field"
              placeholder="2025"
            />
          </FormField>

          <FormField
            icon={<Award className="h-4 w-4" />}
            label="Major"
          >
            <input
              id="major"
              name="major"
              type="text"
              value={formData.major || ''}
              onChange={handleChange}
              className="input-field"
              placeholder="Computer Science"
            />
          </FormField>

          <FormField
            icon={<Award className="h-4 w-4" />}
            label="Minor"
          >
            <input
              id="minor"
              name="minor"
              type="text"
              value={formData.minor || ''}
              onChange={handleChange}
              className="input-field"
              placeholder="Mathematics"
            />
          </FormField>

          <FormField
            icon={<Award className="h-4 w-4" />}
            label="GPA"
            hint="Scale of 4.0"
          >
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.01"
              min="0"
              max="4.0"
              value={formData.gpa || ''}
              onChange={handleChange}
              className="input-field"
              placeholder="3.85"
            />
          </FormField>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          className="px-6"
        >
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button 
          type="submit"
          className="px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <style jsx>{`
        .input-field {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid hsl(var(--input));
          background: hsl(var(--background));
          font-size: 0.875rem;
          transition: all 0.2s;
        }
        .input-field:focus {
          outline: none;
          ring: 2px;
          ring-color: hsl(var(--ring));
          border-color: hsl(var(--ring));
        }
        .input-field::placeholder {
          color: hsl(var(--muted-foreground));
        }
      `}</style>
    </form>
  );
}

// Helper Component for Form Fields
function FormField({ 
  icon, 
  label, 
  required = false,
  hint,
  children 
}: { 
  icon: React.ReactNode;
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 text-sm font-medium">
        <span className="text-muted-foreground">{icon}</span>
        {label}
        {required && <span className="text-red-500">*</span>}
        {hint && <span className="text-xs text-muted-foreground font-normal">({hint})</span>}
      </Label>
      {children}
    </div>
  );
}
