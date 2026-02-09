import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import type { NextRequest } from 'next/server';

const protectedRoutes = [
  '/class-rep',
  '/cod',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token) {
      return NextResponse.redirect(new URL('/auth/signin', request.url));
    }
    // Role-based protection
    if (pathname.startsWith('/class-rep') && token.role !== 'CLASS_REP') {
      return NextResponse.redirect(new URL('/', request.url));
    }
    if (pathname.startsWith('/cod') && token.role !== 'COD') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/class-rep/:path*', '/cod/:path*'],
};