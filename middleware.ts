import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedPaths = ['/search', '/dashboard', '/profile', '/essay-guidance', '/resume-guidance'];
const authPaths = ['/login', '/signup'];

const apiUrl = process.env.API_URL || 'http://localhost:5001';

// Client-side fast validation of JWT format and expiration
function isJwtValid(token: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;

    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);
    return payload.exp > now;
  } catch (error) {
    console.error('Error validating JWT:', error);
    return false;
  }
}

// Optional: backend token validation
async function validateToken(token: string) {
  try {
    const response = await fetch(`${apiUrl}/api/auth/validate`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Token validation response:', response.status);
    return response.ok;
  } catch (error) {
    console.log('Error validating token:', error);
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  console.log('Token from cookie:', token ? 'Found' : 'Not found');

  const { pathname } = request.nextUrl;
  const isProtectedPath = protectedPaths.some((path) => pathname.startsWith(path));
  const isAuthPath = authPaths.some((path) => pathname.startsWith(path));

  const tokenIsValid = token && isJwtValid(token);

  if (isProtectedPath && !tokenIsValid) {
    console.log('Protected path access denied, redirecting to login');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isAuthPath && tokenIsValid) {
    console.log('Auth path with valid token, redirecting to search');
    return NextResponse.redirect(new URL('/search', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/search/:path*',
    '/dashboard/:path*',
    '/profile/:path*',
    '/essay-guidance/:path*',
    '/resume-guidance/:path*',
    '/login',
    '/signup',
  ],
};
