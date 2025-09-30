'use client';

import { useState, useEffect } from 'react';
import { useProfile } from '@/app/features/profile/hooks/useProfile';
import { ResponsivePageLayout } from '@/components/responsive/ResponsivePageLayout';
import { ProfileDropdown } from '@/app/components/ProfileDropdown';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { profileService } from '@/app/features/profile/services/profile.service';
import { StudentProfile } from '@/app/features/profile/types/profile.types';
import { X, Plus } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ProfilePage() {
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

  // State for editing
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<StudentProfile>({
    full_name: '',
    age: null,
    gender: '',
    school: '',
	  graduation_year: null,
    gpa: null,
    rank: null,
    sat_score: null,
    act_score: null
  });

  // Update edited profile when profile changes
  useEffect(() => {
    if (profile) {
      setEditedProfile({
        full_name: profile.full_name || '',
        age: profile.age || null,
        gender: profile.gender || '',
        school: profile.school || '',
		    graduation_year: profile.graduation_year || null,
        gpa: profile.gpa || null,
        rank: null,
        sat_score: profile.sat_score || null,
        act_score: profile.act_score || null
      });
    }
  }, [profile]);

  // State for adding new items
  const [newAward, setNewAward] = useState({ name: '', level: '' });
  const [newExtracurricular, setNewExtracurricular] = useState({ activity: '', role: '' });

  // Navigation links
  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
	{ href: "/essay-guidance", label: "Essay" },
  ];

  // Handle profile update
	const handleProfileUpdate = async () => {
	  try {
		if (!updateProfile) {
		  console.error('Update profile function is undefined');
		  return;
		}

		// ✅ Refresh backend data
		const refreshed = await profileService.getProfile();

    if (refreshed) {
      // ✅ Update local form state
      setEditedProfile({
        full_name: refreshed.full_name || '',
        age: refreshed.age || null,
        gender: refreshed.gender || '',
        school: refreshed.school || '',
        graduation_year: refreshed.graduation_year || null,
        gpa: refreshed.gpa || null,
        rank: refreshed.rank !== undefined && refreshed.rank !== null ? parseInt(refreshed.rank, 10) : null,
        sat_score: refreshed.sat_score || null,
        act_score: refreshed.act_score || null
      });
    }
		

		setIsEditing(false);
	  } catch (err) {
		console.error('Update failed', err);
	  }
	};

  // Handle adding award
  const handleAddAward = async () => {
    try {
      if (addAward) {
        await addAward(newAward);
        setNewAward({ name: '', level: '' });
      } else {
        console.error('Add award function is undefined');
      }
    } catch (err) {
      console.error('Add award failed', err);
    }
  };

  // Handle adding extracurricular
  const handleAddExtracurricular = async () => {
		try {
		  if (addExtracurricular) {
			await addExtracurricular(newExtracurricular);
			setNewExtracurricular({ activity: '', role: '' });
		  } else {
			console.error('Add extracurricular function is undefined');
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

  // Render loading state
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

  // Render error state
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
      <div className="space-y-6">
        {/* Basic Profile Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Manage your personal details</CardDescription>
            </div>
            <Button 
              variant={isEditing ? "outline" : "default"} 
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isEditing ? (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input 
                    value={editedProfile.full_name || ''} 
                    onChange={(e) => setEditedProfile({
                      ...editedProfile, 
                      full_name: e.target.value
                    })}
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Age</label>
                  <Input 
                    type="number" 
                    value={editedProfile.age || ''} 
                    onChange={(e) => setEditedProfile({
                      ...editedProfile, 
                      age: e.target.value ? parseInt(e.target.value) : null
                    })}
                    placeholder="Enter age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Gender</label>
                  <Select 
                    value={editedProfile.gender || ''} 
                    onValueChange={(value) => setEditedProfile({
                      ...editedProfile, 
                      gender: value
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                      <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">School</label>
                  <Input 
                    value={editedProfile.school || ''} 
                    onChange={(e) => setEditedProfile({
                      ...editedProfile, 
                      school: e.target.value
                    })}
                    placeholder="Enter school name"
                  />
                </div>
				<div>
				  <label className="block text-sm font-medium mb-2">Graduation Year</label>
				  <Input 
					type="number"
					value={editedProfile.graduation_year || ''}
					onChange={(e) => setEditedProfile({
					  ...editedProfile,
					  graduation_year: e.target.value ? parseInt(e.target.value) : null
					})}
					placeholder="Enter graduation year"
				  />
				</div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="text-lg">{profile?.full_name || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="text-lg">{profile?.age || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="text-lg">{profile?.gender || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">School</p>
                  <p className="text-lg">{profile?.school || 'Not set'}</p>
                </div>
				<div>
				  <p className="text-sm text-muted-foreground">Graduation Year</p>
				  <p className="text-lg">{profile?.graduation_year || 'Not set'}</p>
				</div>
              </>
            )}
          </CardContent>
          {isEditing && (
            <CardContent>
              <Button 
                onClick={handleProfileUpdate}
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </CardContent>
          )}
        </Card>

        <Card>
        <CardHeader>
          <CardTitle>Academic Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">GPA</label>
                <Input
				  type="number"
				  step="0.01"
				  value={editedProfile.gpa ?? ''}
				  onChange={(e) =>
					setEditedProfile({
					  ...editedProfile,
					  gpa: e.target.value ? parseFloat(e.target.value) : null,
					})
				  }
				  placeholder="Enter GPA"
				/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Rank</label>
                <Input
				  type="number"
				  value={editedProfile.rank ?? ''}
				  onChange={(e) =>
					setEditedProfile({
					  ...editedProfile,
            rank: e.target.value ? parseInt(e.target.value, 10) : null,
					})
				  }
				  placeholder="Enter class rank"
				/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">SAT Score</label>
                <Input
				  type="number"
				  value={editedProfile.sat_score ?? ''}
				  onChange={(e) =>
					setEditedProfile({
					  ...editedProfile,
					  sat_score: e.target.value ? parseInt(e.target.value) : null,
					})
				  }
				  placeholder="Enter SAT score"
				/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">ACT Score</label>
                <Input
				  type="number"
				  value={editedProfile.act_score ?? ''}
				  onChange={(e) =>
					setEditedProfile({
					  ...editedProfile,
					  act_score: e.target.value ? parseInt(e.target.value) : null,
					})
				  }
				  placeholder="Enter ACT score"
				/>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-sm text-muted-foreground">GPA</p>
                <p className="text-lg">{profile?.gpa ? profile.gpa.toFixed(2) : 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rank</p>
                <p className="text-lg">{profile?.rank || 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SAT Score</p>
                <p className="text-lg">{profile?.sat_score || 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ACT Score</p>
                <p className="text-lg">{profile?.act_score || 'Not set'}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Awards Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Awards</CardTitle>
            <CardDescription>Highlight your achievements</CardDescription>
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
                  <label className="block text-sm font-medium mb-2">Award Name</label>
                  <Input 
                    value={newAward.name}
                    onChange={(e) => setNewAward({...newAward, name: e.target.value})}
                    placeholder="Enter award name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Award Level</label>
                  <Select 
                    value={newAward.level || ''} 
                    onValueChange={(value) => setNewAward({...newAward, level: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select award level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="National">National</SelectItem>
                      <SelectItem value="State">State</SelectItem>
                      <SelectItem value="Local">Local</SelectItem>
                      <SelectItem value="International">International</SelectItem>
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
            <p className="text-muted-foreground">No awards added yet</p>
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
                    <TableCell>{award.name}</TableCell>
                    <TableCell>{award.level || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => award.id && handleRemoveAward(award.id)}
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
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Extracurricular Activities</CardTitle>
            <CardDescription>Showcase your involvement</CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" /> Add Activity
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Extracurricular Activity</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Activity Name</label>
                  <Input 
                    value={newExtracurricular.activity}
                    onChange={(e) => setNewExtracurricular({...newExtracurricular, activity: e.target.value})}
                    placeholder="Enter activity name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Role (Optional)</label>
                  <Input 
                    value={newExtracurricular.role || ''}
                    onChange={(e) => setNewExtracurricular({...newExtracurricular, role: e.target.value})}
                    placeholder="Enter your role"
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
            <p className="text-muted-foreground">No extracurricular activities added yet</p>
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
                    <TableCell>{activity.activity}</TableCell>
                    <TableCell>{activity.role || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => activity.id && handleRemoveExtracurricular(activity.id)}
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
    </ResponsivePageLayout>
  );
}
