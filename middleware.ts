import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Staging access control - restrict access by auth/IP
// HTTPS redirect - force HTTPS in production
export function middleware(request: NextRequest) {
  // SECURITY: Force HTTPS redirect in production
  if (process.env.NODE_ENV === 'production') {
    const protocol = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol;
    const host = request.headers.get('host') || request.nextUrl.host;
    
    // Redirect HTTP to HTTPS
    if (protocol === 'http:' || protocol === 'HTTP') {
      return NextResponse.redirect(
        new URL(`https://${host}${request.nextUrl.pathname}${request.nextUrl.search}`, request.url),
        301 // Permanent redirect
      );
    }
  }

  // Only apply in staging environment (use STAGING_ENABLED env var)
  if (process.env.STAGING_ENABLED === 'true') {
    // Check if authentication is required
    const requireAuth = process.env.STAGING_REQUIRE_AUTH === 'true';
    
    if (requireAuth) {
      // Check IP whitelist
      const clientIP = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                      request.headers.get('x-real-ip') || 
                      request.headers.get('x-client-ip') ||
                      'unknown';
      
      const allowedIPs = process.env.STAGING_ALLOWED_IPS?.split(',').map(ip => ip.trim()) || [];
      
      // Allow localhost in development
      const isLocalhost = clientIP === '127.0.0.1' || clientIP === '::1' || clientIP === 'localhost';
      
      if (!isLocalhost && allowedIPs.length > 0 && !allowedIPs.includes(clientIP)) {
        // IP not whitelisted - deny access
        return new NextResponse(
          JSON.stringify({ 
            error: 'Access Denied', 
            message: 'Your IP address is not authorized to access this staging environment.' 
          }),
          { 
            status: 403,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
      
      // SECURITY: Check authentication (if implemented)
      const authToken = request.cookies.get('admin_auth_token') || 
                       request.headers.get('authorization');
      
      // SECURITY: In production, enforce proper authentication
      // For now, allow if IP is whitelisted or localhost
      // TODO: Replace with proper session/JWT authentication
      if (!authToken && !isLocalhost && allowedIPs.length > 0) {
        // Deny access if not authenticated and not localhost
        if (request.nextUrl.pathname.startsWith('/admin')) {
          return new NextResponse(
            JSON.stringify({ 
              error: 'Access Denied', 
              message: 'Authentication required for staging environment.' 
            }),
            { 
              status: 403,
              headers: { 'Content-Type': 'application/json' }
            }
          );
        }
      }
    }
  }
  
  return NextResponse.next();
}

// Configure which routes to apply middleware to
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
