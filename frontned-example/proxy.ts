import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Retrieve auth cookies set by your NestJS backend
  const accessToken = request.cookies.get('access_token')?.value;
  const refreshToken = request.cookies.get('refresh_token')?.value;

  const isAuthenticated = Boolean(accessToken || refreshToken);

  // Define route groups
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/signup');
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/profile');

  // 1. Redirect unauthenticated users trying to access protected pages
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname); // Keep track of where they were trying to go
    return NextResponse.redirect(loginUrl);
  }

  // 2. Redirect already authenticated users away from login/signup pages
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Specify which routes this proxy should intercept
export const config = {
  matcher: [
    /*
     * Match all routes EXCEPT:
     * - api routes (/api/*)
     * - static files (_next/static, _next/image, favicon.ico, images)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};