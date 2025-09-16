import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Block database-related API routes when running without database
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const apiPath = request.nextUrl.pathname;
    
    // Allow only essential API routes, block database-dependent ones
    const blockedRoutes = [
      '/api/init-db',
      '/api/users',
      '/api/channels',
      '/api/messages'
    ];
    
    const isBlocked = blockedRoutes.some(route => apiPath.startsWith(route));
    
    if (isBlocked) {
      console.log(`🚫 Blocked database API call: ${apiPath}`);
      return NextResponse.json(
        { 
          error: 'Database not configured', 
          message: 'This API endpoint requires database configuration. Chat functionality works without database.' 
        },
        { status: 503 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*'
  ]
};
