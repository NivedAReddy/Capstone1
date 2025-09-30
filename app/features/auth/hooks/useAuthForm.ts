import { useState } from 'react';
import { useAuth } from '../store/auth.context'
import { useRouter } from 'next/navigation';
import { authService } from '../services/auth.service';
import { LoginFormData, SignupFormData } from '../types/auth.types';

export function useAuthForm(type: 'login' | 'signup') {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { setUser, setToken } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setError('');
        setLoading(true);

        try {
            if (type === 'login') {
                const loginData: LoginFormData = {
                    email: formData.get('email') as string,
                    password: formData.get('password') as string,
                };

                const response = await authService.login(
                    loginData.email,
                    loginData.password
                );

                setUser(response.user);
                setToken(response.access_token);
                router.push('/search');
            } else {
                const signupData: SignupFormData = {
                    email: formData.get('email') as string,
                    password: formData.get('password') as string,
                    firstName: formData.get('firstName') as string,
                    lastName: formData.get('lastName') as string,
                    highSchool: formData.get('highSchool') as string,
                    graduationYear: formData.get('graduationYear') as string,
                }

                const response = await authService.signup(signupData);
				const { user, access_token } = response;

        setUser({
          ...user,
          graduationYear: Number(signupData.graduationYear),
        });
				setToken(access_token);

				// ✅ Immediately save user profile info to backend
				const profileRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile/update`, {
				  method: 'POST',
				  headers: {
					'Authorization': `Bearer ${access_token}`,
					'Content-Type': 'application/json',
				  },
				  body: JSON.stringify({
					id: user.id,
					full_name: `${signupData.firstName} ${signupData.lastName}`,
					school: signupData.highSchool,
					graduation_year: signupData.graduationYear,
				  }),
				});

				if (!profileRes.ok) {
				  const errorText = await profileRes.text();
				  console.error('⚠️ Profile creation failed:', errorText);
				} else {
				  console.log('✅ User profile created!');
				}

				router.push('/search');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return { error, loading, handleSubmit };
}
