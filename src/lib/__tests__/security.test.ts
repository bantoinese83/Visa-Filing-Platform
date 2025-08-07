import {
  hashPassword,
  comparePassword,
  generateToken,
  verifyToken,
  sanitizeInput,
  validateFileType,
  validateFileSize,
  generateCSRFToken,
  validateCSRFToken,
  rateLimit,
  validateEmail,
  validatePassword,
} from '../security'

// Mock bcrypt
jest.mock('bcryptjs', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}))

// Mock jsonwebtoken
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}))

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const mockBcrypt = bcrypt as jest.Mocked<typeof bcrypt>
const mockJwt = jwt as jest.Mocked<typeof jwt>

describe('Security Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Password Hashing', () => {
    it('should hash password correctly', async () => {
      const password = 'MySecurePassword123!'
      const hashedPassword = '$2b$10$hashedpasswordstring'

      mockBcrypt.hash.mockResolvedValue(hashedPassword as never)

      const result = await hashPassword(password)

      expect(mockBcrypt.hash).toHaveBeenCalledWith(password, 12)
      expect(result).toBe(hashedPassword)
    })

    it('should compare password correctly', async () => {
      const password = 'MySecurePassword123!'
      const hashedPassword = '$2b$10$hashedpasswordstring'

      mockBcrypt.compare.mockResolvedValue(true as never)

      const result = await comparePassword(password, hashedPassword)

      expect(mockBcrypt.compare).toHaveBeenCalledWith(password, hashedPassword)
      expect(result).toBe(true)
    })

    it('should return false for incorrect password', async () => {
      const password = 'WrongPassword'
      const hashedPassword = '$2b$10$hashedpasswordstring'

      mockBcrypt.compare.mockResolvedValue(false as never)

      const result = await comparePassword(password, hashedPassword)

      expect(result).toBe(false)
    })
  })

  describe('JWT Token Management', () => {
    it('should generate token correctly', () => {
      const payload = { userId: '123', role: 'applicant' }
      const secret = 'test-secret'
      const token = 'generated.jwt.token'

      mockJwt.sign.mockReturnValue(token)

      const result = generateToken(payload, secret)

      expect(mockJwt.sign).toHaveBeenCalledWith(payload, secret, { expiresIn: '24h' })
      expect(result).toBe(token)
    })

    it('should verify token correctly', () => {
      const token = 'valid.jwt.token'
      const secret = 'test-secret'
      const payload = { userId: '123', role: 'applicant' }

      mockJwt.verify.mockReturnValue(payload)

      const result = verifyToken(token, secret)

      expect(mockJwt.verify).toHaveBeenCalledWith(token, secret)
      expect(result).toEqual(payload)
    })

    it('should throw error for invalid token', () => {
      const token = 'invalid.jwt.token'
      const secret = 'test-secret'

      mockJwt.verify.mockImplementation(() => {
        throw new Error('Invalid token')
      })

      expect(() => verifyToken(token, secret)).toThrow('Invalid token')
    })
  })

  describe('Input Sanitization', () => {
    it('should sanitize HTML content', () => {
      const input = '<script>alert("xss")</script>Hello World'
      const result = sanitizeInput(input)

      expect(result).toBe('Hello World')
    })

    it('should remove dangerous HTML tags', () => {
      const input = '<img src="x" onerror="alert(1)">Safe content'
      const result = sanitizeInput(input)

      expect(result).toBe('Safe content')
    })

    it('should handle null and undefined', () => {
      expect(sanitizeInput(null)).toBe('')
      expect(sanitizeInput(undefined)).toBe('')
    })

    it('should preserve safe content', () => {
      const input = 'This is safe content with <strong>bold</strong> text'
      const result = sanitizeInput(input)

      expect(result).toBe('This is safe content with bold text')
    })
  })

  describe('File Validation', () => {
    it('should validate allowed file types', () => {
      const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
      
      expect(validateFileType('image/jpeg', allowedTypes)).toBe(true)
      expect(validateFileType('image/png', allowedTypes)).toBe(true)
      expect(validateFileType('application/pdf', allowedTypes)).toBe(true)
    })

    it('should reject disallowed file types', () => {
      const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
      
      expect(validateFileType('text/html', allowedTypes)).toBe(false)
      expect(validateFileType('application/exe', allowedTypes)).toBe(false)
    })

    it('should validate file size', () => {
      const maxSize = 5 * 1024 * 1024 // 5MB
      
      expect(validateFileSize(1024 * 1024, maxSize)).toBe(true) // 1MB
      expect(validateFileSize(5 * 1024 * 1024, maxSize)).toBe(true) // 5MB
      expect(validateFileSize(6 * 1024 * 1024, maxSize)).toBe(false) // 6MB
    })
  })

  describe('CSRF Protection', () => {
    it('should generate CSRF token', () => {
      const token = generateCSRFToken()
      
      expect(token).toBeDefined()
      expect(typeof token).toBe('string')
      expect(token.length).toBeGreaterThan(0)
    })

    it('should validate CSRF token', () => {
      const token = generateCSRFToken()
      
      expect(validateCSRFToken(token)).toBe(true)
      expect(validateCSRFToken('invalid-token')).toBe(false)
    })
  })

  describe('Rate Limiting', () => {
    it('should allow requests within limit', () => {
      const key = 'test-user'
      const limit = 10
      const windowMs = 60000 // 1 minute
      
      // Simulate multiple requests
      for (let i = 0; i < 5; i++) {
        expect(rateLimit(key, limit, windowMs)).toBe(true)
      }
    })

    it('should block requests over limit', () => {
      const key = 'test-user-2'
      const limit = 3
      const windowMs = 60000 // 1 minute
      
      // Make requests up to limit
      expect(rateLimit(key, limit, windowMs)).toBe(true)
      expect(rateLimit(key, limit, windowMs)).toBe(true)
      expect(rateLimit(key, limit, windowMs)).toBe(true)
      
      // This should be blocked
      expect(rateLimit(key, limit, windowMs)).toBe(false)
    })
  })

  describe('Email Validation', () => {
    it('should validate correct email formats', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.org',
        '123@numbers.com',
      ]

      validEmails.forEach(email => {
        expect(validateEmail(email)).toBe(true)
      })
    })

    it('should reject invalid email formats', () => {
      const invalidEmails = [
        'invalid-email',
        '@example.com',
        'user@',
        'user@.com',
        'user..name@example.com',
        'user@example..com',
      ]

      invalidEmails.forEach(email => {
        expect(validateEmail(email)).toBe(false)
      })
    })
  })

  describe('Password Validation', () => {
    it('should validate strong passwords', () => {
      const strongPasswords = [
        'Password123!',
        'MySecurePass1@',
        'ComplexP@ssw0rd',
        'Str0ng#Pass',
      ]

      strongPasswords.forEach(password => {
        expect(validatePassword(password)).toBe(true)
      })
    })

    it('should reject weak passwords', () => {
      const weakPasswords = [
        'password', // no uppercase, no number, no special char
        'PASSWORD', // no lowercase, no number, no special char
        'Password', // no number, no special char
        'Password123', // no special char
        'pass', // too short
        '12345678', // no letters, no special char
      ]

      weakPasswords.forEach(password => {
        expect(validatePassword(password)).toBe(false)
      })
    })

    it('should check for minimum length', () => {
      expect(validatePassword('Pass1!')).toBe(false) // too short
      expect(validatePassword('Password123!')).toBe(true) // correct length
    })

    it('should check for uppercase letter', () => {
      expect(validatePassword('password123!')).toBe(false) // no uppercase
      expect(validatePassword('Password123!')).toBe(true) // has uppercase
    })

    it('should check for lowercase letter', () => {
      expect(validatePassword('PASSWORD123!')).toBe(false) // no lowercase
      expect(validatePassword('Password123!')).toBe(true) // has lowercase
    })

    it('should check for number', () => {
      expect(validatePassword('Password!')).toBe(false) // no number
      expect(validatePassword('Password123!')).toBe(true) // has number
    })

    it('should check for special character', () => {
      expect(validatePassword('Password123')).toBe(false) // no special char
      expect(validatePassword('Password123!')).toBe(true) // has special char
    })
  })
}) 