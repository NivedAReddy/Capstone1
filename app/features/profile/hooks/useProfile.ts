import { useState, useEffect } from 'react';
import { profileService, StudentProfile, Award, Extracurricular } from '@/app/features/profile/services/profile.service';

// Default empty state to prevent undefined errors
// const defaultProfileState: StudentProfile = {
//   full_name: '',
//   age: null,
//   gender: '',
//   school: '',
//   graduation_year: null,
//   gpa: null,
//   rank: '',
//   sat_score: null,
//   act_score: null
// };

export function useProfile() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [awards, setAwards] = useState<Award[]>([]);
  const [extracurriculars, setExtracurriculars] = useState<Extracurricular[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfileData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [profileData, awardsData, extracurricularData] = await Promise.all([
        profileService.getProfile(),
        profileService.getAwards(),
        profileService.getExtracurriculars()
      ]);

      setProfile(profileData || null);
      setAwards(awardsData || []);
      setExtracurriculars(extracurricularData || []);
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : 'An unexpected error occurred while fetching profile data';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updatedProfile: StudentProfile) => {
    try {
      setIsLoading(true);
      setError(null);
      const updated = await profileService.updateProfile(updatedProfile);
      setProfile(updated);
      await fetchProfileData(); // ✅ force refresh after update
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : "An unexpected error occurred while updating profile";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const addAward = async (awardData: Award) => {
    try {
      setIsLoading(true);
      const newAward = await profileService.addAward(awardData);
      setAwards(prev => [...prev, newAward]);
      return newAward;
    } catch (err) {
      setError('Failed to add award');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const removeAward = async (awardId: string) => {
    try {
      setIsLoading(true);
      await profileService.removeAward(awardId);
      setAwards(prev => prev.filter(a => a.id !== awardId));
    } catch (err) {
      setError('Failed to remove award');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const addExtracurricular = async (data: Extracurricular) => {
    try {
      setIsLoading(true);
      const newOne = await profileService.addExtracurricular(data);
      setExtracurriculars(prev => [...prev, newOne]);
      return newOne;
    } catch (err) {
      setError('Failed to add activity');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const removeExtracurricular = async (id: string) => {
    try {
      setIsLoading(true);
      await profileService.removeExtracurricular(id);
      setExtracurriculars(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      setError('Failed to remove activity');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  return {
    profile,
    awards,
    extracurriculars,
    isLoading,
    error,
    updateProfile,
    addAward,
    removeAward,
    addExtracurricular,
    removeExtracurricular,
    refetch: fetchProfileData
  };
}
