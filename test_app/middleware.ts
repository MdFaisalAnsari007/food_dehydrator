import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Extract the HTTP-only jwt cookie
  const token = request.cookies.get('jwt')?.value;

  // Protect /admin routes except /admin/login
  if (request.nextUrl.pathname.startsWith('/admin') && request.nextUrl.pathname !== '/admin/login') {
    if (!token) {
      if (request.nextUrl.pathname === '/admin/products/add' || request.nextUrl.pathname === '/admin/(dashboard)/products/add') {
        return NextResponse.redirect(new URL('/signup', request.url));
      }
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Protect /checkout
  if (request.nextUrl.pathname.startsWith('/checkout')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

// Ensure middleware only runs on matching paths to optimize performance
export const config = {
  matcher: ['/admin/:path*', '/checkout/:path*'],
};
