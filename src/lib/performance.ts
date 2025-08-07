// Performance monitoring utilities
export class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map()
  private marks: Map<string, number> = new Map()

  // Start timing an operation
  startTimer(name: string): void {
    this.marks.set(name, performance.now())
  }

  // End timing an operation and record the duration
  endTimer(name: string): number {
    const startTime = this.marks.get(name)
    if (!startTime) {
      console.warn(`Timer '${name}' was not started`)
      return 0
    }

    const duration = performance.now() - startTime
    this.marks.delete(name)

    if (!this.metrics.has(name)) {
      this.metrics.set(name, [])
    }
    this.metrics.get(name)!.push(duration)

    return duration
  }

  // Get average duration for an operation
  getAverageDuration(name: string): number {
    const durations = this.metrics.get(name)
    if (!durations || durations.length === 0) return 0

    return durations.reduce((sum, duration) => sum + duration, 0) / durations.length
  }

  // Get all metrics
  getMetrics(): Record<string, { average: number; count: number; min: number; max: number }> {
    const result: Record<string, { average: number; count: number; min: number; max: number }> = {}

    for (const [name, durations] of this.metrics.entries()) {
      if (durations.length === 0) continue

      const average = durations.reduce((sum, duration) => sum + duration, 0) / durations.length
      const min = Math.min(...durations)
      const max = Math.max(...durations)

      result[name] = {
        average,
        count: durations.length,
        min,
        max,
      }
    }

    return result
  }

  // Clear all metrics
  clearMetrics(): void {
    this.metrics.clear()
    this.marks.clear()
  }
}

// Web Vitals monitoring
export class WebVitalsMonitor {
  private observer: PerformanceObserver | null = null

  constructor() {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      this.observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.handleWebVital(entry)
        }
      })
    }
  }

  start(): void {
    if (this.observer) {
      this.observer.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint'] })
    }
  }

  stop(): void {
    if (this.observer) {
      this.observer.disconnect()
    }
  }

  private handleWebVital(entry: PerformanceEntry): void {
    const metric = {
      name: entry.name,
      value: entry.startTime,
      type: entry.entryType,
      timestamp: Date.now(),
    }

    // Log to console for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Web Vital:', metric)
    }

    // Send to analytics in production
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(metric)
    }
  }

  private sendToAnalytics(metric: any): void {
    // Implementation for sending metrics to analytics service
    // This could be Google Analytics, custom analytics, etc.
    console.log('Sending metric to analytics:', metric)
  }
}

// Memory usage monitoring
export class MemoryMonitor {
  private interval: NodeJS.Timeout | null = null

  start(intervalMs: number = 30000): void {
    this.interval = setInterval(() => {
      this.checkMemoryUsage()
    }, intervalMs)
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
  }

  private checkMemoryUsage(): void {
    if (typeof performance !== 'undefined' && 'memory' in performance) {
      const memory = (performance as any).memory
      const usage = {
        used: memory.usedJSHeapSize,
        total: memory.totalJSHeapSize,
        limit: memory.jsHeapSizeLimit,
        percentage: (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100,
      }

      if (usage.percentage > 80) {
        console.warn('High memory usage detected:', usage)
      }

      if (process.env.NODE_ENV === 'development') {
        console.log('Memory usage:', usage)
      }
    }
  }
}

// Image optimization utilities
export class ImageOptimizer {
  static async compressImage(file: File, maxWidth: number = 1920, quality: number = 0.8): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const img = new Image()

      img.onload = () => {
        // Calculate new dimensions
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height)
        const newWidth = img.width * ratio
        const newHeight = img.height * ratio

        canvas.width = newWidth
        canvas.height = newHeight

        // Draw and compress
        ctx?.drawImage(img, 0, 0, newWidth, newHeight)
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('Failed to compress image'))
          }
        }, 'image/jpeg', quality)
      }

      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = URL.createObjectURL(file)
    })
  }

  static getOptimalImageSize(originalWidth: number, originalHeight: number, maxWidth: number = 1920): {
    width: number
    height: number
  } {
    const ratio = Math.min(maxWidth / originalWidth, maxWidth / originalHeight)
    return {
      width: Math.round(originalWidth * ratio),
      height: Math.round(originalHeight * ratio),
    }
  }
}

// Bundle size analyzer
export class BundleAnalyzer {
  static analyzeBundleSize(): void {
    if (typeof window !== 'undefined') {
      const resources = performance.getEntriesByType('resource')
      const jsResources = resources.filter(resource => 
        resource.name.includes('.js') || resource.name.includes('.mjs')
      )

      const totalSize = jsResources.reduce((sum, resource) => {
        const transferSize = (resource as any).transferSize || 0
        return sum + transferSize
      }, 0)

      console.log('Bundle analysis:', {
        totalJSResources: jsResources.length,
        totalSize: `${(totalSize / 1024 / 1024).toFixed(2)} MB`,
        resources: jsResources.map(resource => ({
          name: resource.name,
          size: `${((resource as any).transferSize / 1024).toFixed(2)} KB`,
        })),
      })
    }
  }
}

// Lazy loading utilities
export class LazyLoader {
  static createIntersectionObserver(
    callback: (entries: IntersectionObserverEntry[]) => void,
    options: IntersectionObserverInit = {}
  ): IntersectionObserver | null {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      return new IntersectionObserver(callback, {
        rootMargin: '50px',
        threshold: 0.1,
        ...options,
      })
    }
    return null
  }

  static lazyLoadImages(): void {
    const images = document.querySelectorAll('img[data-src]')
    const observer = this.createIntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement
          img.src = img.dataset.src!
          img.removeAttribute('data-src')
          observer?.unobserve(img)
        }
      })
    })

    images.forEach((img) => observer?.observe(img))
  }
}

// Cache utilities
export class CacheManager {
  private static cache = new Map<string, { data: any; timestamp: number; ttl: number }>()

  static set(key: string, data: any, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    })
  }

  static get(key: string): any | null {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  static clear(): void {
    this.cache.clear()
  }

  static cleanup(): void {
    const now = Date.now()
    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        this.cache.delete(key)
      }
    }
  }
}

// Performance optimization hooks
export function usePerformanceMonitor() {
  const monitor = new PerformanceMonitor()

  return {
    startTimer: monitor.startTimer.bind(monitor),
    endTimer: monitor.endTimer.bind(monitor),
    getMetrics: monitor.getMetrics.bind(monitor),
    clearMetrics: monitor.clearMetrics.bind(monitor),
  }
}

export function useWebVitalsMonitor() {
  const monitor = new WebVitalsMonitor()

  return {
    start: monitor.start.bind(monitor),
    stop: monitor.stop.bind(monitor),
  }
}

export function useMemoryMonitor() {
  const monitor = new MemoryMonitor()

  return {
    start: monitor.start.bind(monitor),
    stop: monitor.stop.bind(monitor),
  }
} 