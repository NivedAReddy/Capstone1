'use client';

import AuthPage from '@/components/responsive/AuthPage';

export default function Login() {
    return (
        <AuthPage
            type="login"
            title="Log in to continue your journey"
            subtitle="Access your personalized college and career guidance in just a few clicks"
            bgColor="bg-[#FFB5A7]"
			showForgotPassword={true} // Added prop to enable the forgot password link
        />
    );
}