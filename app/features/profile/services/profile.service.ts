import { authService } from '@/app/features/auth/services/auth.service';

// Types for profile data
export interface StudentProfile {
  id?: string;
  full_name?: string | null;
  age?: number | null;
  gender?: string | null;
  school?: string | null;
  graduation_year?: number | null;
  gpa?: number | null;
  rank?: string | null;
  sat_score?: number | null;
  act_score?: number | null;
}

export interface Award {
  id?: string;
  user_id?: string;
  name: string;
  level?: string | null;
}

export interface Extracurricular {
  id?: string;
  user_id?: string;
  activity: string;
  role?: string | null;
}

// Ensure API URL is always available
const getApiUrl = (): string => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  console.log('Using API URL:', apiUrl);
  
  console.log('API URL Configuration:');
  console.log('NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
  console.log('NEXT_PUBLIC_VERCEL_URL:', process.env.NEXT_PUBLIC_VERCEL_URL);
  console.log('Resolved API URL:', apiUrl);
  return apiUrl;
};

// Centralized error handling
const handleFetchError = (error: any, context: string) => {
  console.error(`Detailed Error in ${context}:`, error);
  
  if (error instanceof TypeError) {
    console.error('Network Error Details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
  }

  if (error.response) {
    // The request was made and the server responded with a status code
    console.error('Server Response Error:', {
      status: error.response.status,
      data: error.response.data
    });
  } else if (error.request) {
    // The request was made but no response was received
    console.error('No Response Received:', error.request);
  }

  if (error instanceof Error) {
    throw new Error(`${context} Error: ${error.message}`);
  }

  throw new Error(`Unexpected error in ${context}`);
};

export const profileService = {
  // Fetch user's profile
  async getProfile(): Promise<StudentProfile | null> {
	  try {
		const API_URL = getApiUrl();
		const token = authService.getToken();

		if (!token) {
		  throw new Error('No authentication token found');
		}

		const response = await fetch(`${API_URL}/api/profile/get`, {
		  method: 'GET',
		  headers: { 
			'Authorization': `Bearer ${token}`,
			'Content-Type': 'application/json'
		  },
		  credentials: 'include'  // Important for cross-origin cookies
		});

		// Log full response for debugging
		console.log('Fetch Response:', {
		  status: response.status,
		  statusText: response.statusText,
		  headers: Object.fromEntries(response.headers.entries())
		});

		if (!response.ok) {
		  const errorText = await response.text();
		  throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
		}

		return await response.json();
	  } catch (error) {
		return handleFetchError(error, 'getProfile');
	  }
	},

  // Update profile
  async updateProfile(profileData: StudentProfile): Promise<StudentProfile> {
    try {
      const API_URL = getApiUrl();
      const token = authService.getToken();

      if (!token) {
        console.error('No authentication token found');
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_URL}/api/profile/update`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profileData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Profile update error:', errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      return handleFetchError(error, 'updateProfile');
    }
  },

	async getAwards(): Promise<Award[]> {
    try {
      const API_URL = getApiUrl();
      const token = authService.getToken();

      if (!token) {
        console.error('No authentication token found');
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_URL}/api/profile/awards`, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Awards fetch error:', errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      return handleFetchError(error, 'getAwards');
    }
  },
  
  async addAward(awardData: Award): Promise<Award> {
	  try {
		const API_URL = getApiUrl();
		const token = authService.getToken();
		const response = await fetch(`${API_URL}/api/profile/awards`, {
		  method: 'POST',
		  headers: {
			'Authorization': `Bearer ${token}`,
			'Content-Type': 'application/json'
		  },
		  body: JSON.stringify(awardData)
		});

		if (!response.ok) {
		  const errorText = await response.text();
		  throw new Error(`Server error: ${response.status} - ${errorText}`);
		}

		return await response.json();
	  } catch (error) {
		return handleFetchError(error, 'addAward');
	  }
	},
	
	async removeAward(id: string): Promise<void> {
		try {
		  const API_URL = getApiUrl();
		  const token = authService.getToken();

		  if (!token) throw new Error('Authentication required. Please log in.');

		  const response = await fetch(`${API_URL}/api/profile/awards/${id}`, {
			method: 'DELETE',
			headers: {
			  'Authorization': `Bearer ${token}`,
			}
		  });

		  if (!response.ok) {
			const errorText = await response.text();
			throw new Error(`Failed to delete award: ${errorText}`);
		  }
		} catch (error) {
		  return handleFetchError(error, 'removeAward');
		}
	  },

  async getExtracurriculars(): Promise<Extracurricular[]> {
    try {
      const API_URL = getApiUrl();
      const token = authService.getToken();

      if (!token) {
        console.error('No authentication token found');
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_URL}/api/profile/extracurriculars`, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Extracurriculars fetch error:', errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      return handleFetchError(error, 'getExtracurriculars');
    }
  },
  
  async addExtracurricular(extracurricularData: Extracurricular): Promise<Extracurricular> {
	  try {
		const API_URL = getApiUrl();
		const token = authService.getToken();
		const response = await fetch(`${API_URL}/api/profile/extracurriculars`, {
		  method: 'POST',
		  headers: {
			'Authorization': `Bearer ${token}`,
			'Content-Type': 'application/json'
		  },
		  body: JSON.stringify(extracurricularData)
		});

		if (!response.ok) {
		  const errorText = await response.text();
		  throw new Error(`Server error: ${response.status} - ${errorText}`);
		}

		return await response.json();
	  } catch (error) {
		return handleFetchError(error, 'addExtracurricular');
	  }
	},
	
	async removeExtracurricular(id: string): Promise<void> {
    try {
      const API_URL = getApiUrl();
      const token = authService.getToken();

      if (!token) throw new Error('Authentication required. Please log in.');

      const response = await fetch(`${API_URL}/api/profile/extracurriculars/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to delete extracurricular: ${errorText}`);
      }
    } catch (error) {
      return handleFetchError(error, 'removeExtracurricular');
    }
  }
};
