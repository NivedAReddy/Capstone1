'use client'

import { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types/auth.types';
import { authService } from '../services/auth.service';
import Cookies from 'js-cookie';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    setUser: (user: User | null) => void;
    setToken: (token: string) => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchUser = async () => {
        try {
            const userData = await authService.getCurrentUser();
            setUser(userData);
        } catch (error) {
            console.error('Failed to fetch user:', error);
            authService.logout();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const token = Cookies.get('auth_token');
        if (token) {
            fetchUser();
        } else {
            setIsLoading(false);
        }
    }, []);

    const setToken = (token: string) => {
        if (token) {
            Cookies.set('auth_token', token, {
                path: '/'
            })
        } else {
            Cookies.remove('auth_token');
        }
    }

    const logout = () => {
        authService.logout();
        setUser(null);
    }
    
    const refreshUser = async () => {
        await fetchUser();
    }

    return (
        <AuthContext.Provider value = {{ user, isLoading, setUser, setToken, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}