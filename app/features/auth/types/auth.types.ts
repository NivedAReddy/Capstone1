export interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    highSchool?: string;
    graduationYear?: number;
}

export interface AuthResponse {
    user: User;
    access_token: string;
    refresh_token: string;
}

export interface LoginFormData {
    email: string;
    password: string;
}

export interface SignupFormData extends LoginFormData {
    firstName: string;
    lastName: string;
    highSchool: string;
    graduationYear: string;
}