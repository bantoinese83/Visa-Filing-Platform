import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Security headers configuration
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-XSS-Protection': '1; mode=block',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self' https://api.stripe.com https://api.openai.com",
    "frame-src 'self' https://js.stripe.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),
}

// Rate limiting configuration
const rateLimitMap = new Map()

const rateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100, // limit each IP to 100 requests per windowMs
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const windowStart = now - rateLimit.windowMs
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, [])
  }
  
  const requests = rateLimitMap.get(ip)
  const validRequests = requests.filter((timestamp: number) => timestamp > windowStart)
  
  if (validRequests.length >= rateLimit.maxRequests) {
    return true
  }
  
  validRequests.push(now)
  rateLimitMap.set(ip, validRequests)
  
  return false
}

// Clean up old entries from rate limit map
setInterval(() => {
  const now = Date.now()
  const windowStart = now - rateLimit.windowMs
  
  for (const [ip, requests] of rateLimitMap.entries()) {
    const validRequests = requests.filter((timestamp: number) => timestamp > windowStart)
    if (validRequests.length === 0) {
      rateLimitMap.delete(ip)
    } else {
      rateLimitMap.set(ip, validRequests)
    }
  }
}, 60000) // Clean up every minute

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // Get client IP
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
  
  // Apply rate limiting
  if (isRateLimited(ip)) {
    return new NextResponse('Too Many Requests', { status: 429 })
  }
  
  // Apply security headers
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value)
  })
  
  // Additional security checks
  const url = request.nextUrl
  
  // Block access to sensitive files
  if (url.pathname.startsWith('/.env') || 
      url.pathname.startsWith('/.git') || 
      url.pathname.startsWith('/package.json') ||
      url.pathname.startsWith('/prisma/')) {
    return new NextResponse('Not Found', { status: 404 })
  }
  
  // Validate API routes
  if (url.pathname.startsWith('/api/')) {
    // Add API-specific security headers
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate')
    response.headers.set('Pragma', 'no-cache')
    
    // Validate request method for sensitive endpoints
    if (url.pathname.startsWith('/api/applications/') && request.method === 'POST') {
      // Add additional validation for application creation
      const contentType = request.headers.get('content-type')
      if (!contentType?.includes('application/json')) {
        return new NextResponse('Unsupported Media Type', { status: 415 })
      }
    }
  }
  
  // Add request logging for debugging
  console.log(`${new Date().toISOString()} - ${request.method} ${url.pathname} - IP: ${ip}`)
  
  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
} 