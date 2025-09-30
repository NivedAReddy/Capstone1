import { SignupFormData, User } from "../types/auth.types";
import Cookies from 'js-cookie';
import { supabase } from '@/lib/supabase';

const COOKIE_OPTIONS = {
    path: '/',
    sameSite: 'None' as const,
    secure: true,
    expires: 7 // 7 days
};

export const authService = {
    async login(email: string, password: string) {
        if (!supabase) {
            throw new Error('Supabase client not initialized');
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            throw new Error(error.message || 'Failed to login');
        }

        if (!data.session) {
            throw new Error('No session returned from authentication');
        }

        Cookies.set('auth_token', data.session.access_token, COOKIE_OPTIONS);

        const userData = {
            id: data.user?.id || '',
            email: data.user.email || '',
            firstName: data.user.user_metadata?.first_name || '',
            lastName: data.user.user_metadata?.last_name || '',
            highSchool: data.user.user_metadata?.high_school || '',
            graduationYear: data.user.user_metadata?.graduation_year || '',
        };

        return {
            access_token: data.session.access_token,
            user: userData
        };
    },

    async signup(userData: SignupFormData) {
        if (!supabase) {
            throw new Error('Supabase client not initialized');
        }

        const { data, error } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
            options: {
                data: {
                    first_name: userData.firstName,
                    last_name: userData.lastName,
                    high_school: userData.highSchool,
                    graduation_year: userData.graduationYear,
                }
            }
        });

        if (error) {
            throw new Error(error.message || 'Failed to signup');
        }

        if (!data.session) {
            // This can happen if email confirmation is required
            return {
                access_token: '',
                user: {
                    id: data.user?.id || '',
                    email: userData.email,
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    highSchool: userData.highSchool,
                    graduationYear: userData.graduationYear,
                }
            };
        }

        Cookies.set('auth_token', data.session.access_token, COOKIE_OPTIONS);

        return {
            access_token: data.session.access_token,
            user: {
                id: data.user?.id || '',
                email: data.user?.email || '',
                firstName: userData.firstName,
                lastName: userData.lastName,
                highSchool: userData.highSchool,
                graduationYear: userData.graduationYear,
            }
        };
    },

    async requestPasswordReset(email: string) {
        if (!supabase) {
            throw new Error('Supabase client not initialized');
        }

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) {
            throw new Error(error.message || 'Failed to send password reset email');
        }

        return { success: true };
    },

    async resetPassword(newPassword: string) {
        if (!supabase) {
            throw new Error('Supabase client not initialized');
        }

        const { error } = await supabase.auth.updateUser({
            password: newPassword
        });

        if (error) {
            throw new Error(error.message || 'Failed to reset password');
        }

        return { success: true };
    },

    async getCurrentUser(): Promise<User> {
        if (!supabase) {
            throw new Error('Supabase client not initialized');
        }

        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
            throw new Error('No authenticated user found');
        }

        const user = data.user;

        return {
            id: user.id,
            email: user.email || '',
            firstName: user.user_metadata?.first_name || '',
            lastName: user.user_metadata?.last_name || '',
            highSchool: user.user_metadata?.high_school || '',
            graduationYear: user.user_metadata?.graduation_year || '',
        };
    },

    validateToken(token: string): boolean {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return false;

            const payload = JSON.parse(atob(parts[1]));
            const now = Math.floor(Date.now() / 1000);
            return payload.exp > now;
        } catch (error) {
            console.error("Error validating token:", error);
            return false;
        }
    },

    getToken() {
        return Cookies.get('auth_token');
    },

    logout() {
        Cookies.remove('auth_token', { path: '/' });

        if (supabase) {
            supabase.auth.signOut();
        }
    }
};
