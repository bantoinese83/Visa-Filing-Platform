import { NextRequest, NextResponse } from 'next/server'
import { monitoring } from '@/lib/monitoring'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    
    switch (type) {
      case 'health':
        return NextResponse.json(monitoring.getHealthStatus())
        
      case 'performance':
        const stats = monitoring.getPerformanceStats()
        return NextResponse.json(stats)
        
      case 'errors':
        const errors = monitoring.getErrorLogs()
        return NextResponse.json({ errors })
        
      case 'analytics':
        const analytics = monitoring.getUserAnalytics()
        return NextResponse.json({ analytics })
        
      case 'security':
        const securityEvents = monitoring.getSecurityEvents()
        return NextResponse.json({ securityEvents })
        
      case 'metrics':
        const performanceMetrics = monitoring.getPerformanceMetrics()
        return NextResponse.json({ performanceMetrics })
        
      default:
        return NextResponse.json({
          status: 'ok',
          timestamp: new Date().toISOString(),
          uptime: process.uptime(),
          memoryUsage: process.memoryUsage(),
          health: monitoring.getHealthStatus()
        })
    }
  } catch (error) {
    console.error('Monitoring API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, page, userId, sessionId } = body
    
    if (action && page) {
      monitoring.logUserAnalytics({
        timestamp: Date.now(),
        userId,
        action,
        page,
        sessionId: sessionId || 'unknown'
      })
    }
    
    return NextResponse.json({ status: 'logged' })
  } catch (error) {
    console.error('Monitoring POST error:', error)
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )
  }
} 