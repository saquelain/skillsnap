import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Match /classes/class-X-cbse-online-tuition pattern
  const match = pathname.match(/^\/classes\/class-(\d+)-cbse-online-tuition$/);
  
  if (match) {
    const classNumber = match[1];
    // Rewrite to dynamic route
    return NextResponse.rewrite(new URL(`/classes/${classNumber}`, request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/classes/:path*',
};