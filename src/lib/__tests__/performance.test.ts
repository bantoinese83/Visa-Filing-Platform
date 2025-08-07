import {
  measurePerformance,
  optimizeImage,
  lazyLoadComponent,
  debounce,
  throttle,
  memoize,
  cacheResult,
  measureMemoryUsage,
  optimizeBundle,
  trackWebVitals,
} from '../performance'

// Mock performance API
const mockPerformance = {
  now: jest.fn(),
  mark: jest.fn(),
  measure: jest.fn(),
  getEntriesByType: jest.fn(),
}

global.performance = mockPerformance as any

// Mock console
const mockConsole = {
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}

global.console = mockConsole as any

describe('Performance Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Performance Measurement', () => {
    it('should measure function execution time', async () => {
      const mockFn = jest.fn().mockImplementation(() => {
        return new Promise(resolve => setTimeout(resolve, 100))
      })

      const result = await measurePerformance(mockFn, 'test-function')

      expect(mockFn).toHaveBeenCalled()
      expect(result.executionTime).toBeGreaterThan(0)
      expect(result.functionName).toBe('test-function')
    })

    it('should handle synchronous functions', () => {
      const mockFn = jest.fn().mockReturnValue('result')

      const result = measurePerformance(mockFn, 'sync-function')

      expect(mockFn).toHaveBeenCalled()
      expect(result.executionTime).toBeGreaterThan(0)
      expect(result.functionName).toBe('sync-function')
    })

    it('should handle function errors', async () => {
      const mockFn = jest.fn().mockRejectedValue(new Error('Test error'))

      await expect(measurePerformance(mockFn, 'error-function')).rejects.toThrow('Test error')
    })
  })

  describe('Image Optimization', () => {
    it('should optimize image quality', () => {
      const originalImage = 'data:image/jpeg;base64,test-data'
      const quality = 0.8

      const result = optimizeImage(originalImage, quality)

      expect(result).toBeDefined()
      expect(typeof result).toBe('string')
    })

    it('should handle invalid image data', () => {
      const invalidImage = 'invalid-image-data'
      const quality = 0.8

      const result = optimizeImage(invalidImage, quality)

      expect(result).toBe(invalidImage)
    })
  })

  describe('Lazy Loading', () => {
    it('should create lazy loaded component', () => {
      const mockComponent = () => {
        const div = document.createElement('div')
        div.textContent = 'Lazy Component'
        return div
      }
      
      const lazyComponent = lazyLoadComponent(mockComponent)

      expect(lazyComponent).toBeDefined()
      expect(typeof lazyComponent).toBe('function')
    })

    it('should handle component loading errors', () => {
      const mockComponent = () => {
        throw new Error('Component error')
      }

      const lazyComponent = lazyLoadComponent(mockComponent)

      expect(lazyComponent).toBeDefined()
      expect(typeof lazyComponent).toBe('function')
    })
  })

  describe('Debouncing', () => {
    it('should debounce function calls', async () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 100)

      // Call multiple times quickly
      debouncedFn()
      debouncedFn()
      debouncedFn()

      // Wait for debounce delay
      await new Promise(resolve => setTimeout(resolve, 150))

      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should respect delay time', async () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 200)

      debouncedFn()

      // Call before delay
      await new Promise(resolve => setTimeout(resolve, 100))
      debouncedFn()

      // Wait for full delay
      await new Promise(resolve => setTimeout(resolve, 250))

      expect(mockFn).toHaveBeenCalledTimes(1)
    })
  })

  describe('Throttling', () => {
    it('should throttle function calls', async () => {
      const mockFn = jest.fn()
      const throttledFn = throttle(mockFn, 100)

      // Call multiple times
      throttledFn()
      throttledFn()
      throttledFn()

      expect(mockFn).toHaveBeenCalledTimes(1)

      // Wait and call again
      await new Promise(resolve => setTimeout(resolve, 150))
      throttledFn()

      expect(mockFn).toHaveBeenCalledTimes(2)
    })

    it('should respect throttle limit', async () => {
      const mockFn = jest.fn()
      const throttledFn = throttle(mockFn, 100)

      throttledFn()
      throttledFn()

      expect(mockFn).toHaveBeenCalledTimes(1)
    })
  })

  describe('Memoization', () => {
    it('should memoize function results', () => {
      const mockFn = jest.fn().mockImplementation((a, b) => a + b)
      const memoizedFn = memoize(mockFn)

      const result1 = memoizedFn(2, 3)
      const result2 = memoizedFn(2, 3)

      expect(result1).toBe(5)
      expect(result2).toBe(5)
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should handle different arguments', () => {
      const mockFn = jest.fn().mockImplementation((a, b) => a + b)
      const memoizedFn = memoize(mockFn)

      memoizedFn(2, 3)
      memoizedFn(4, 5)

      expect(mockFn).toHaveBeenCalledTimes(2)
    })
  })

  describe('Caching', () => {
    it('should cache function results', async () => {
      const mockFn = jest.fn().mockResolvedValue('cached-result')
      const cachedFn = cacheResult(mockFn, 1000)

      const result1 = await cachedFn('key')
      const result2 = await cachedFn('key')

      expect(result1).toBe('cached-result')
      expect(result2).toBe('cached-result')
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should handle cache expiration', async () => {
      const mockFn = jest.fn().mockResolvedValue('fresh-result')
      const cachedFn = cacheResult(mockFn, 100)

      await cachedFn('key')
      await new Promise(resolve => setTimeout(resolve, 150))
      await cachedFn('key')

      expect(mockFn).toHaveBeenCalledTimes(2)
    })
  })

  describe('Memory Usage', () => {
    it('should measure memory usage', () => {
      const result = measureMemoryUsage()

      expect(result).toHaveProperty('used')
      expect(result).toHaveProperty('total')
      expect(result).toHaveProperty('percentage')
    })

    it('should handle memory measurement errors', () => {
      // Mock performance.memory to be undefined
      const originalMemory = (global.performance as any).memory
      delete (global.performance as any).memory

      const result = measureMemoryUsage()

      expect(result).toEqual({
        used: 0,
        total: 0,
        percentage: 0,
      })

      // Restore original
      ;(global.performance as any).memory = originalMemory
    })
  })

  describe('Bundle Optimization', () => {
    it('should analyze bundle size', () => {
      const mockBundle = {
        'main.js': 1024 * 1024, // 1MB
        'vendor.js': 2 * 1024 * 1024, // 2MB
        'styles.css': 512 * 1024, // 512KB
      }

      const result = optimizeBundle(mockBundle)

      expect(result).toHaveProperty('totalSize')
      expect(result).toHaveProperty('recommendations')
      expect(result.totalSize).toBe(3.5 * 1024 * 1024) // 3.5MB
    })

    it('should provide optimization recommendations', () => {
      const mockBundle = {
        'main.js': 5 * 1024 * 1024, // 5MB - too large
        'vendor.js': 1 * 1024 * 1024, // 1MB
      }

      const result = optimizeBundle(mockBundle)

      expect(result.recommendations).toContain('Consider code splitting')
      expect(result.recommendations).toContain('Optimize main.js')
    })
  })

  describe('Web Vitals Tracking', () => {
    it('should track LCP', () => {
      const mockLCP = 2500
      trackWebVitals('LCP', mockLCP)

      expect(mockConsole.log).toHaveBeenCalledWith('LCP:', mockLCP)
    })

    it('should track FID', () => {
      const mockFID = 150
      trackWebVitals('FID', mockFID)

      expect(mockConsole.log).toHaveBeenCalledWith('FID:', mockFID)
    })

    it('should track CLS', () => {
      const mockCLS = 0.1
      trackWebVitals('CLS', mockCLS)

      expect(mockConsole.log).toHaveBeenCalledWith('CLS:', mockCLS)
    })

    it('should warn about poor performance', () => {
      const poorLCP = 4000
      trackWebVitals('LCP', poorLCP)

      expect(mockConsole.warn).toHaveBeenCalledWith('Poor LCP performance detected')
    })
  })
}) 