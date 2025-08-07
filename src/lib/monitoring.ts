import { NextRequest } from 'next/server'

// Performance monitoring
export interface PerformanceMetrics {
  timestamp: number
  url: string
  method: string
  responseTime: number
  statusCode: number
  userAgent?: string
  ip?: string
}

// Error tracking
export interface ErrorLog {
  timestamp: number
  error: string
  stack?: string
  url?: string
  userId?: string
  userAgent?: string
  ip?: string
}

// User analytics
export interface UserAnalytics {
  timestamp: number
  userId?: string
  action: string
  page: string
  sessionId: string
  userAgent?: string
  ip?: string
}

// Security events
export interface SecurityEvent {
  timestamp: number
  eventType: 'login_attempt' | 'failed_login' | 'suspicious_activity' | 'rate_limit_exceeded'
  ip: string
  userAgent?: string
  userId?: string
  details?: Record<string, any>
}

class MonitoringService {
  private static instance: MonitoringService
  private logs: Array<PerformanceMetrics | ErrorLog | UserAnalytics | SecurityEvent> = []

  private constructor() {}

  static getInstance(): MonitoringService {
    if (!MonitoringService.instance) {
      MonitoringService.instance = new MonitoringService()
    }
    return MonitoringService.instance
  }

  // Performance monitoring
  logPerformance(metrics: PerformanceMetrics): void {
    this.logs.push(metrics)
    this.flushLogs()
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Performance:', metrics)
    }
  }

  // Error tracking
  logError(error: ErrorLog): void {
    this.logs.push(error)
    this.flushLogs()
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('❌ Error:', error)
    }
  }

  // User analytics
  logUserAnalytics(analytics: UserAnalytics): void {
    this.logs.push(analytics)
    this.flushLogs()
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('👤 User Analytics:', analytics)
    }
  }

  // Security events
  logSecurityEvent(event: SecurityEvent): void {
    this.logs.push(event)
    this.flushLogs()
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.warn('🔒 Security Event:', event)
    }
  }

  // Get performance metrics
  getPerformanceMetrics(timeRange: number = 24 * 60 * 60 * 1000): PerformanceMetrics[] {
    const cutoff = Date.now() - timeRange
    return this.logs.filter(
      (log): log is PerformanceMetrics => 
        'responseTime' in log && log.timestamp > cutoff
    )
  }

  // Get error logs
  getErrorLogs(timeRange: number = 24 * 60 * 60 * 1000): ErrorLog[] {
    const cutoff = Date.now() - timeRange
    return this.logs.filter(
      (log): log is ErrorLog => 
        'error' in log && log.timestamp > cutoff
    )
  }

  // Get user analytics
  getUserAnalytics(timeRange: number = 24 * 60 * 60 * 1000): UserAnalytics[] {
    const cutoff = Date.now() - timeRange
    return this.logs.filter(
      (log): log is UserAnalytics => 
        'action' in log && log.timestamp > cutoff
    )
  }

  // Get security events
  getSecurityEvents(timeRange: number = 24 * 60 * 60 * 1000): SecurityEvent[] {
    const cutoff = Date.now() - timeRange
    return this.logs.filter(
      (log): log is SecurityEvent => 
        'eventType' in log && log.timestamp > cutoff
    )
  }

  // Calculate performance statistics
  getPerformanceStats(): {
    avgResponseTime: number
    totalRequests: number
    errorRate: number
    topEndpoints: Array<{ url: string; count: number }>
  } {
    const metrics = this.getPerformanceMetrics()
    const errors = this.getErrorLogs()
    
    const avgResponseTime = metrics.length > 0 
      ? metrics.reduce((sum, m) => sum + m.responseTime, 0) / metrics.length 
      : 0
    
    const totalRequests = metrics.length
    const errorRate = totalRequests > 0 ? (errors.length / totalRequests) * 100 : 0
    
    // Group by URL and count requests
    const endpointCounts = metrics.reduce((acc, metric) => {
      acc[metric.url] = (acc[metric.url] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    const topEndpoints = Object.entries(endpointCounts)
      .map(([url, count]) => ({ url, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
    
    return {
      avgResponseTime,
      totalRequests,
      errorRate,
      topEndpoints
    }
  }

  // Health check
  getHealthStatus(): {
    status: 'healthy' | 'warning' | 'critical'
    metrics: {
      uptime: number
      memoryUsage: number
      errorRate: number
      responseTime: number
    }
  } {
    const stats = this.getPerformanceStats()
    const memoryUsage = process.memoryUsage().heapUsed / 1024 / 1024 // MB
    
    let status: 'healthy' | 'warning' | 'critical' = 'healthy'
    
    if (stats.errorRate > 5 || stats.avgResponseTime > 2000 || memoryUsage > 500) {
      status = 'warning'
    }
    
    if (stats.errorRate > 10 || stats.avgResponseTime > 5000 || memoryUsage > 1000) {
      status = 'critical'
    }
    
    return {
      status,
      metrics: {
        uptime: process.uptime(),
        memoryUsage,
        errorRate: stats.errorRate,
        responseTime: stats.avgResponseTime
      }
    }
  }

  private flushLogs(): void {
    // In production, this would send logs to external services
    // For now, we'll keep them in memory and periodically clear old logs
    if (this.logs.length > 10000) {
      const cutoff = Date.now() - (7 * 24 * 60 * 60 * 1000) // 7 days
      this.logs = this.logs.filter(log => log.timestamp > cutoff)
    }
  }
}

// Middleware for request monitoring
export function withMonitoring(handler: Function) {
  return async (req: NextRequest, ...args: any[]) => {
    const startTime = Date.now()
    const monitoring = MonitoringService.getInstance()
    
    try {
      const response = await handler(req, ...args)
      const endTime = Date.now()
      
      // Log performance metrics
      monitoring.logPerformance({
        timestamp: startTime,
        url: req.url,
        method: req.method,
        responseTime: endTime - startTime,
        statusCode: response?.status || 200,
        userAgent: req.headers.get('user-agent') || undefined,
        ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || undefined
      })
      
      return response
    } catch (error) {
      const endTime = Date.now()
      
      // Log error
      monitoring.logError({
        timestamp: startTime,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        url: req.url,
        userAgent: req.headers.get('user-agent') || undefined,
        ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || undefined
      })
      
      throw error
    }
  }
}

// Utility functions for logging
export const monitoring = MonitoringService.getInstance()

export function logUserAction(action: string, page: string, userId?: string, sessionId?: string): void {
  monitoring.logUserAnalytics({
    timestamp: Date.now(),
    userId,
    action,
    page,
    sessionId: sessionId || 'unknown'
  })
}

export function logSecurityEvent(
  eventType: SecurityEvent['eventType'], 
  ip: string, 
  userId?: string, 
  details?: Record<string, any>
): void {
  monitoring.logSecurityEvent({
    timestamp: Date.now(),
    eventType,
    ip,
    userId,
    details
  })
}

// Export for use in API routes
export { MonitoringService } 