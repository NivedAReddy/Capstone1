import { UserProfile } from '../types/profile.types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Mail, 
  GraduationCap, 
  Calendar, 
  Award, 
  School,
  Edit3,
  MapPin
} from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile;
  onEdit: () => void;
}

export function ProfileView({ profile, onEdit }: ProfileViewProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Hero Section with Gradient Background */}
      <Card className="relative overflow-hidden border-none shadow-lg">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-10" />
        
        <div className="relative p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar Section */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition duration-300" />
              <Avatar className="relative h-32 w-32 border-4 border-white shadow-xl">
                <AvatarImage src={profile.avatar} alt={profile.name} />
                <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Profile Info */}
            <div className="flex-1 space-y-3">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  {profile.name}
                </h1>
                <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">{profile.email}</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-4 mt-4">
                {profile.graduationYear && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 rounded-full">
                    <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      Class of {profile.graduationYear}
                    </span>
                  </div>
                )}
                {profile.gpa && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950 rounded-full">
                    <Award className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">
                      {profile.gpa.toFixed(2)} GPA
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Edit Button */}
            <Button 
              onClick={onEdit}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Bio Section */}
          {profile.bio && (
            <>
              <Separator className="my-6" />
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                  <User className="h-4 w-4" />
                  About
                </h3>
                <p className="text-base leading-relaxed">{profile.bio}</p>
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Academic Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Education Card */}
        <Card className="p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <School className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold">Education</h2>
          </div>
          
          <div className="space-y-4">
            <InfoItem
              label="School"
              value={profile.schoolName || 'Not specified'}
              icon={<MapPin className="h-4 w-4" />}
            />
            <InfoItem
              label="Graduation Year"
              value={profile.graduationYear?.toString() || 'Not specified'}
              icon={<Calendar className="h-4 w-4" />}
            />
          </div>
        </Card>

        {/* Academic Performance Card */}
        <Card className="p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <GraduationCap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-xl font-semibold">Academic Details</h2>
          </div>
          
          <div className="space-y-4">
            <InfoItem
              label="Major"
              value={profile.major || 'Not specified'}
              icon={<Award className="h-4 w-4" />}
            />
            <InfoItem
              label="Minor"
              value={profile.minor || 'Not specified'}
              icon={<Award className="h-4 w-4" />}
            />
            {profile.gpa !== undefined && (
              <InfoItem
                label="GPA"
                value={profile.gpa.toFixed(2)}
                icon={<Award className="h-4 w-4" />}
                highlight
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Helper Component for Info Items
function InfoItem({ 
  label, 
  value, 
  icon, 
  highlight = false 
}: { 
  label: string; 
  value: string; 
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="text-muted-foreground mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
          {label}
        </p>
        <p className={`text-base font-medium truncate ${
          highlight ? 'text-purple-600 dark:text-purple-400 font-semibold' : ''
        }`}>
          {value}
        </p>
      </div>
    </div>
  );
}