'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile } from '@/app/features/profile/hooks/useProfile';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profileService } from '@/app/features/profile/services/profile.service';
import { StudentProfile } from '@/app/features/profile/services/profile.service';
import { 
  X, 
  Plus, 
  ArrowLeft, 
  User, 
  Mail, 
  School,
  Calendar,
  Award,
  GraduationCap,
  Edit3,
  Save,
  Trophy,
  Activity
} from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  const router = useRouter();
  const { 
    profile, 
    awards, 
    extracurriculars, 
    isLoading, 
    error, 
    updateProfile, 
    addAward, 
    removeAward, 
    addExtracurricular, 
    removeExtracurricular 
  } = useProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<StudentProfile>({
    full_name: '',
    age: null,
    gender: '',
    school: '',
    graduation_year: null,
    gpa: null,
    rank: '',
    sat_score: null,
    act_score: null
  });

  const [newAward, setNewAward] = useState({ name: '', level: '' });
  const [newExtracurricular, setNewExtracurricular] = useState({ activity: '', role: '' });

  useEffect(() => {
    if (profile) {
      setEditedProfile({
        full_name: profile.full_name || '',
        age: profile.age || null,
        gender: profile.gender || '',
        school: profile.school || '',
        graduation_year: profile.graduation_year || null,
        gpa: profile.gpa || null,
        rank: profile.rank || '',
        sat_score: profile.sat_score || null,
        act_score: profile.act_score || null
      });
    }
  }, [profile]);

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    { href: "/essay-guidance", label: "Essay" },
  ];

  const goToDashboard = () => {
    router.push('/dashboard');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const handleProfileUpdate = async () => {
    try {
      if (updateProfile) {
        await updateProfile(editedProfile);
        const refreshed = await profileService.getProfile();
        if (refreshed) {
          setEditedProfile(refreshed);
        }
        setIsEditing(false);
      }
    } catch (err) {
      console.error('Update failed', err);
    }
  };

  const handleAddAward = async () => {
    try {
      if (addAward) {
        await addAward({ ...newAward, id: Date.now().toString() });
        setNewAward({ name: '', level: '' });
      }
    } catch (err) {
      console.error('Add award failed', err);
    }
  };

  const handleAddExtracurricular = async () => {
    try {
      if (addExtracurricular) {
        await addExtracurricular({ ...newExtracurricular, id: Date.now().toString() });
        setNewExtracurricular({ activity: '', role: '' });
      }
    } catch (err) {
      console.error('Add extracurricular failed', err);
    }
  };

  const handleRemoveAward = async (awardId: string) => {
    try {
      await removeAward(awardId);
    } catch (err) {
      console.error("Failed to remove award:", err);
    }
  };

  const handleRemoveExtracurricular = async (extracurricularId: string) => {
    try {
      await removeExtracurricular(extracurricularId);
    } catch (err) {
      console.error("Failed to remove extracurricular:", err);
    }
  };

  if (isLoading) {
    return (
      <ResponsivePageLayout
        pageTitle="Profile"
        navLinks={navLinks}
        headerChildren={<ProfileDropdown />}
      >
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </ResponsivePageLayout>
    );
  }

  if (error) {
    return (
      <ResponsivePageLayout
        pageTitle="Profile"
        navLinks={navLinks}
        headerChildren={<ProfileDropdown />}
      >
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </ResponsivePageLayout>
    );
  }

  return (
    <ResponsivePageLayout
      pageTitle="Profile"
      navLinks={navLinks}
      headerChildren={<ProfileDropdown />}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950 -m-6 p-6">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={goToDashboard}
            className="hover:bg-white/50 dark:hover:bg-slate-800/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {/* Hero Profile Card */}
          <Card className="relative overflow-hidden border-none shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-10" />
            
            <div className="relative p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition duration-300" />
                  <Avatar className="relative h-32 w-32 border-4 border-white shadow-xl">
                    <AvatarImage src={undefined} alt={profile?.full_name || 'User'} />
                    <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {getInitials(profile?.full_name || 'U')}
                    </AvatarFallback>
                  </Avatar>
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                      {profile?.full_name || 'Not set'}
                    </h1>
                    <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="text-sm">{profile?.school || 'No school set'}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4">
                    {profile?.graduation_year && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 rounded-full">
                        <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          Class of {profile.graduation_year}
                        </span>
                      </div>
                    )}
                    {profile?.gpa && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950 rounded-full">
                        <Award className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm font-medium text-green-700 dark:text-green-300">
                          {profile.gpa.toFixed(2)} GPA
                        </span>
                      </div>
                    )}
                    {profile?.age && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 rounded-full">
                        <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                          {profile.age} years old
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <Button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isEditing ? (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </>
                  ) : (
                    <>
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Profile Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Info Card */}
            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>Personal Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <Input 
                        value={editedProfile.full_name || ''} 
                        onChange={(e) => setEditedProfile({...editedProfile, full_name: e.target.value})}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Age</label>
                      <Input 
                        type="number"
                        value={editedProfile.age || ''} 
                        onChange={(e) => setEditedProfile({...editedProfile, age: parseInt(e.target.value) || null})}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Gender</label>
                      <Select 
                        value={editedProfile.gender || ''} 
                        onValueChange={(value) => setEditedProfile({...editedProfile, gender: value})}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                ) : (
                  <>
                    <InfoItem label="Full Name" value={profile?.full_name} icon={<User className="h-4 w-4" />} />
                    <InfoItem label="Age" value={profile?.age?.toString()} icon={<User className="h-4 w-4" />} />
                    <InfoItem label="Gender" value={profile?.gender} icon={<User className="h-4 w-4" />} />
                  </>
                )}
              </CardContent>
            </Card>

            {/* Academic Info Card */}
            <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-purple-500">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle>Academic Details</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <label className="text-sm font-medium">School</label>
                      <Input 
                        value={editedProfile.school || ''} 
                        onChange={(e) => setEditedProfile({...editedProfile, school: e.target.value})}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Graduation Year</label>
                      <Input 
                        type="number"
                        value={editedProfile.graduation_year || ''} 
                        onChange={(e) => setEditedProfile({...editedProfile, graduation_year: parseInt(e.target.value) || null})}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">GPA</label>
                      <Input 
                        type="number"
                        step="0.01"
                        value={editedProfile.gpa || ''} 
                        onChange={(e) => setEditedProfile({...editedProfile, gpa: parseFloat(e.target.value) || null})}
                        className="mt-1"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <InfoItem label="School" value={profile?.school} icon={<School className="h-4 w-4" />} />
                    <InfoItem label="Graduation Year" value={profile?.graduation_year?.toString()} icon={<Calendar className="h-4 w-4" />} />
                    <InfoItem label="GPA" value={profile?.gpa?.toFixed(2)} icon={<Award className="h-4 w-4" />} highlight />
                  </>
                )}
              </CardContent>
              {isEditing && (
                <CardContent className="pt-0">
                  <Button 
                    onClick={handleProfileUpdate}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              )}
            </Card>
          </div>

          {/* Test Scores Card */}
          <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-green-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  <Award className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Test Scores</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {isEditing ? (
                <>
                  <div>
                    <label className="text-sm font-medium">Rank</label>
                    <Input 
                      value={editedProfile.rank || ''} 
                      onChange={(e) => setEditedProfile({...editedProfile, rank: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">SAT Score</label>
                    <Input 
                      type="number"
                      value={editedProfile.sat_score || ''} 
                      onChange={(e) => setEditedProfile({...editedProfile, sat_score: parseInt(e.target.value) || null})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">ACT Score</label>
                    <Input 
                      type="number"
                      value={editedProfile.act_score || ''} 
                      onChange={(e) => setEditedProfile({...editedProfile, act_score: parseInt(e.target.value) || null})}
                      className="mt-1"
                    />
                  </div>
                </>
              ) : (
                <>
                  <InfoItem label="Rank" value={profile?.rank} icon={<Trophy className="h-4 w-4" />} />
                  <InfoItem label="SAT Score" value={profile?.sat_score?.toString()} icon={<Award className="h-4 w-4" />} />
                  <InfoItem label="ACT Score" value={profile?.act_score?.toString()} icon={<Award className="h-4 w-4" />} />
                </>
              )}
            </CardContent>
          </Card>

          {/* Awards Section */}
          <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-yellow-500">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                  <Trophy className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <CardTitle>Awards & Honors</CardTitle>
                  <CardDescription>Showcase your achievements</CardDescription>
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" /> Add Award
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Award</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Award Name</label>
                      <Input 
                        value={newAward.name}
                        onChange={(e) => setNewAward({...newAward, name: e.target.value})}
                        placeholder="Enter award name"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Level</label>
                      <Select 
                        value={newAward.level || ''} 
                        onValueChange={(value) => setNewAward({...newAward, level: value})}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="International">International</SelectItem>
                          <SelectItem value="National">National</SelectItem>
                          <SelectItem value="State">State</SelectItem>
                          <SelectItem value="Local">Local</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleAddAward} className="w-full">
                      Save Award
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {awards.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No awards added yet</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Award Name</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {awards.map((award) => (
                      <TableRow key={award.id}>
                        <TableCell className="font-medium">{award.name}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 rounded-full text-xs">
                            {award.level || 'N/A'}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => award.id && handleRemoveAward(award.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Extracurricular Activities Section */}
          <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Activity className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <CardTitle>Extracurricular Activities</CardTitle>
                  <CardDescription>Highlight your involvement</CardDescription>
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" /> Add Activity
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Activity</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Activity Name</label>
                      <Input 
                        value={newExtracurricular.activity}
                        onChange={(e) => setNewExtracurricular({...newExtracurricular, activity: e.target.value})}
                        placeholder="Enter activity name"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Role</label>
                      <Input 
                        value={newExtracurricular.role || ''}
                        onChange={(e) => setNewExtracurricular({...newExtracurricular, role: e.target.value})}
                        placeholder="Enter your role"
                        className="mt-1"
                      />
                    </div>
                    <Button onClick={handleAddExtracurricular} className="w-full">
                      Save Activity
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {extracurriculars.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No activities added yet</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Activity</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {extracurriculars.map((activity) => (
                      <TableRow key={activity.id}>
                        <TableCell className="font-medium">{activity.activity}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-full text-xs">
                            {activity.role || 'N/A'}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => activity.id && handleRemoveExtracurricular(activity.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ResponsivePageLayout>
  );
}

// Helper Component
function InfoItem({ 
  label, 
  value, 
  icon, 
  highlight = false 
}: { 
  label: string; 
  value?: string | null; 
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
          {value || 'Not set'}
        </p>
      </div>
    </div>
  );
}
