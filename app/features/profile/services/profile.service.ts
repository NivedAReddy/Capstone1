// Type definitions

// TODO: Remove these types from this service class. This should go under types/
// I'm keeping this here to avoid a temporary headache, but a lot of the codebase uses this Student Profile, 
// and some of it uses the new UserProfile type from types/. Need to refactor later to use UserProfile everywhere.

export interface StudentProfile {
  id?: string;
  full_name: string;
  age: number | null;
  gender: string;
  school: string;
  graduation_year: number | null;
  gpa: number | null;
  rank: string;
  sat_score: number | null;
  act_score: number | null;
}

export interface Award {
  id: string;
  name: string;
  level?: string;
  organization?: string;
  date?: string;
  description?: string;
}

export interface Extracurricular {
  id: string;
  activity: string;
  role?: string;
  years?: string;
  description?: string;
}

// API Service with LocalStorage fallback
class ProfileService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
  private PROFILE_KEY = 'collegiate_profile';
  private AWARDS_KEY = 'collegiate_awards';
  private EXTRACURRICULARS_KEY = 'collegiate_extracurriculars';

  async getProfile(): Promise<StudentProfile | null> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/get`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        return this.getLocalProfile();
      }

      const data = await response.json();
      this.saveLocalProfile(data);
      return data;
    } catch (error) {
      return this.getLocalProfile();
    }
  }

  async updateProfile(profile: StudentProfile): Promise<StudentProfile> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/update`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        this.saveLocalProfile(profile);
        return profile;
      }

      this.saveLocalProfile(profile);
      return profile;
    } catch (error) {
      this.saveLocalProfile(profile);
      return profile;
    }
  }

  async getAwards(): Promise<Award[]> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/awards`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        return this.getLocalAwards();
      }

      const data = await response.json();
      this.saveLocalAwards(data);
      return data;
    } catch (error) {
      return this.getLocalAwards();
    }
  }

  async addAward(award: Award): Promise<Award> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/awards`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(award),
      });

      if (!response.ok) {
        const newAward = { ...award, id: award.id || Date.now().toString() };
        const awards = this.getLocalAwards();
        awards.push(newAward);
        this.saveLocalAwards(awards);
        return newAward;
      }

      const data = await response.json();
      const awards = this.getLocalAwards();
      awards.push(data);
      this.saveLocalAwards(awards);
      return data;
    } catch (error) {
      const newAward = { ...award, id: award.id || Date.now().toString() };
      const awards = this.getLocalAwards();
      awards.push(newAward);
      this.saveLocalAwards(awards);
      return newAward;
    }
  }

  async removeAward(awardId: string): Promise<void> {
    try {
      const token = this.getAuthToken();
      await fetch(`${this.baseUrl}/api/profile/awards/${awardId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });
      
      const awards = this.getLocalAwards().filter(a => a.id !== awardId);
      this.saveLocalAwards(awards);
    } catch (error) {
      const awards = this.getLocalAwards().filter(a => a.id !== awardId);
      this.saveLocalAwards(awards);
    }
  }

  async getExtracurriculars(): Promise<Extracurricular[]> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/extracurriculars`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        return this.getLocalExtracurriculars();
      }

      const data = await response.json();
      this.saveLocalExtracurriculars(data);
      return data;
    } catch (error) {
      return this.getLocalExtracurriculars();
    }
  }

  async addExtracurricular(data: Extracurricular): Promise<Extracurricular> {
    try {
      const token = this.getAuthToken();
      const response = await fetch(`${this.baseUrl}/api/profile/extracurriculars`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const newItem = { ...data, id: data.id || Date.now().toString() };
        const items = this.getLocalExtracurriculars();
        items.push(newItem);
        this.saveLocalExtracurriculars(items);
        return newItem;
      }

      const result = await response.json();
      const items = this.getLocalExtracurriculars();
      items.push(result);
      this.saveLocalExtracurriculars(items);
      return result;
    } catch (error) {
      const newItem = { ...data, id: data.id || Date.now().toString() };
      const items = this.getLocalExtracurriculars();
      items.push(newItem);
      this.saveLocalExtracurriculars(items);
      return newItem;
    }
  }

  async removeExtracurricular(id: string): Promise<void> {
    try {
      const token = this.getAuthToken();
      await fetch(`${this.baseUrl}/api/profile/extracurriculars/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });
      
      const items = this.getLocalExtracurriculars().filter(e => e.id !== id);
      this.saveLocalExtracurriculars(items);
    } catch (error) {
      const items = this.getLocalExtracurriculars().filter(e => e.id !== id);
      this.saveLocalExtracurriculars(items);
    }
  }

  // LocalStorage helpers
  private getLocalProfile(): StudentProfile {
    if (typeof window === 'undefined') return this.getMockProfile();
    
    const stored = localStorage.getItem(this.PROFILE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    const mock = this.getMockProfile();
    this.saveLocalProfile(mock);
    return mock;
  }

  private saveLocalProfile(profile: StudentProfile): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.PROFILE_KEY, JSON.stringify(profile));
    }
  }

  private getLocalAwards(): Award[] {
    if (typeof window === 'undefined') return this.getMockAwards();
    
    const stored = localStorage.getItem(this.AWARDS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    const mock = this.getMockAwards();
    this.saveLocalAwards(mock);
    return mock;
  }

  private saveLocalAwards(awards: Award[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.AWARDS_KEY, JSON.stringify(awards));
    }
  }

  private getLocalExtracurriculars(): Extracurricular[] {
    if (typeof window === 'undefined') return this.getMockExtracurriculars();
    
    const stored = localStorage.getItem(this.EXTRACURRICULARS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    const mock = this.getMockExtracurriculars();
    this.saveLocalExtracurriculars(mock);
    return mock;
  }

  private saveLocalExtracurriculars(items: Extracurricular[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.EXTRACURRICULARS_KEY, JSON.stringify(items));
    }
  }

  private getAuthToken(): string {
    if (typeof window === 'undefined') return '';
    
    // Get token from cookies - cookie name is 'auth_token'
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift();
      return '';
    };
    
    return getCookie('auth_token') || '';
  }

  private getMockProfile(): StudentProfile {
    return {
      id: '1',
      full_name: 'Nived Ayyagari',
      age: 18,
      gender: 'Male',
      school: 'Arizona State University',
      graduation_year: 2025,
      gpa: 3.8,
      rank: 'Top 10%',
      sat_score: 1450,
      act_score: 32,
    };
  }

  private getMockAwards(): Award[] {
    return [
      {
        id: '1',
        name: 'National Merit Scholar',
        level: 'National',
        organization: 'National Merit Scholarship Corporation',
        date: '2024',
        description: 'Recognized for outstanding academic achievement',
      },
      {
        id: '2',
        name: 'AP Scholar with Distinction',
        level: 'National',
        organization: 'College Board',
        date: '2024',
      },
    ];
  }

  private getMockExtracurriculars(): Extracurricular[] {
    return [
      {
        id: '1',
        activity: 'Debate Team',
        role: 'Team Captain',
        years: '2022-2025',
        description: 'Led team to state championship',
      },
      {
        id: '2',
        activity: 'Computer Science Club',
        role: 'Vice President',
        years: '2023-2025',
      },
    ];
  }
}

export const profileService = new ProfileService();
