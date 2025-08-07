import { formatCurrency, formatDate, validateEmail, validatePassword, generateId } from '../utils'

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    it('should format currency correctly', () => {
      expect(formatCurrency(100)).toBe('$100.00')
      expect(formatCurrency(1234.56)).toBe('$1,234.56')
      expect(formatCurrency(0)).toBe('$0.00')
    })

    it('should handle Decimal objects', () => {
      const mockDecimal = { toString: () => '123.45' }
      expect(formatCurrency(mockDecimal as any)).toBe('$123.45')
    })
  })

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15T10:30:00Z')
      expect(formatDate(date)).toBe('January 15, 2024')
    })

    it('should handle different date formats', () => {
      const date1 = new Date('2024-12-25')
      const date2 = new Date('2024-06-01')
      
      expect(formatDate(date1)).toBe('December 25, 2024')
      expect(formatDate(date2)).toBe('June 1, 2024')
    })

    it('should handle string dates', () => {
      expect(formatDate('2024-01-15')).toBe('January 15, 2024')
    })

    it('should handle invalid dates gracefully', () => {
      expect(() => formatDate('invalid-date')).not.toThrow()
    })
  })

  describe('validateEmail', () => {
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

  describe('validatePassword', () => {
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

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId()
      const id2 = generateId()
      
      expect(id1).toBeDefined()
      expect(id2).toBeDefined()
      expect(id1).not.toBe(id2)
    })

    it('should generate string IDs', () => {
      const id = generateId()
      expect(typeof id).toBe('string')
      expect(id.length).toBeGreaterThan(0)
    })
  })
}) 