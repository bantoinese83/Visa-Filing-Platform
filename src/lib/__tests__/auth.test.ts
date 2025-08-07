import { getCurrentUser, requireAuth, requireRole, hasRole, canAccessApplication } from '../auth'
import { UserRole } from '@prisma/client'

// Mock the auth function
jest.mock('@/auth', () => ({
  auth: jest.fn(),
}))

// Mock the prisma client
jest.mock('../db', () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    application: {
      findFirst: jest.fn(),
    },
  },
}))

import { auth } from '@/auth'
import { prisma } from '../db'

const mockAuth = auth as jest.MockedFunction<typeof auth>
const mockPrisma = prisma as jest.Mocked<typeof prisma>

describe('Auth Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getCurrentUser', () => {
    it('should return null when no session exists', async () => {
      mockAuth.mockResolvedValue(null)

      const result = await getCurrentUser()

      expect(result).toBeNull()
    })

    it('should return null when session has no user', async () => {
      mockAuth.mockResolvedValue({ user: null })

      const result = await getCurrentUser()

      expect(result).toBeNull()
    })

    it('should return existing user from database', async () => {
      const mockSession = {
        user: {
          id: 'user-1',
          email: 'test@example.com',
          name: 'Test User',
          image: 'https://example.com/avatar.jpg',
          role: UserRole.APPLICANT,
        },
      }

      const mockDbUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: 'https://example.com/avatar.jpg',
        role: UserRole.APPLICANT,
      }

      mockAuth.mockResolvedValue(mockSession)
      mockPrisma.user.findUnique.mockResolvedValue(mockDbUser)

      const result = await getCurrentUser()

      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: 'user-1' },
        select: {
          id: true,
          email: true,
          displayName: true,
          avatar: true,
          role: true,
        },
      })
      expect(result).toEqual(mockDbUser)
    })

    it('should create new user if not found in database', async () => {
      const mockSession = {
        user: {
          id: 'user-1',
          email: 'test@example.com',
          name: 'Test User',
          image: 'https://example.com/avatar.jpg',
          role: UserRole.APPLICANT,
        },
      }

      const mockNewUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: 'https://example.com/avatar.jpg',
        role: UserRole.APPLICANT,
      }

      mockAuth.mockResolvedValue(mockSession)
      mockPrisma.user.findUnique.mockResolvedValue(null)
      mockPrisma.user.create.mockResolvedValue(mockNewUser)

      const result = await getCurrentUser()

      expect(mockPrisma.user.create).toHaveBeenCalledWith({
        data: {
          id: 'user-1',
          email: 'test@example.com',
          displayName: 'Test User',
          avatar: 'https://example.com/avatar.jpg',
          role: UserRole.APPLICANT,
        },
        select: {
          id: true,
          email: true,
          displayName: true,
          avatar: true,
          role: true,
        },
      })
      expect(result).toEqual(mockNewUser)
    })

    it('should handle errors gracefully', async () => {
      mockAuth.mockRejectedValue(new Error('Auth error'))

      const result = await getCurrentUser()

      expect(result).toBeNull()
    })
  })

  describe('requireAuth', () => {
    it('should return user when authenticated', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.APPLICANT,
      }

      jest.spyOn(require('@/lib/auth'), 'getCurrentUser').mockResolvedValue(mockUser)

      const result = await requireAuth()

      expect(result).toEqual(mockUser)
    })

    it('should throw error when not authenticated', async () => {
      jest.spyOn(require('@/lib/auth'), 'getCurrentUser').mockResolvedValue(null)

      await expect(requireAuth()).rejects.toThrow('Authentication required')
    })
  })

  describe('requireRole', () => {
    it('should return user when role matches', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.ADMIN,
      }

      jest.spyOn(require('@/lib/auth'), 'requireAuth').mockResolvedValue(mockUser)

      const result = await requireRole(UserRole.ADMIN)

      expect(result).toEqual(mockUser)
    })

    it('should return user when admin accessing any role', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.ADMIN,
      }

      jest.spyOn(require('@/lib/auth'), 'requireAuth').mockResolvedValue(mockUser)

      const result = await requireRole(UserRole.AGENT)

      expect(result).toEqual(mockUser)
    })

    it('should throw error when role does not match', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.APPLICANT,
      }

      jest.spyOn(require('@/lib/auth'), 'requireAuth').mockResolvedValue(mockUser)

      await expect(requireRole(UserRole.ADMIN)).rejects.toThrow('Access denied. Required role: ADMIN')
    })
  })

  describe('hasRole', () => {
    it('should return true when user has required role', () => {
      const user = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.ADMIN,
      }

      expect(hasRole(user, UserRole.ADMIN)).toBe(true)
    })

    it('should return true when admin accessing any role', () => {
      const user = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.ADMIN,
      }

      expect(hasRole(user, UserRole.AGENT)).toBe(true)
      expect(hasRole(user, UserRole.APPLICANT)).toBe(true)
    })

    it('should return false when user does not have required role', () => {
      const user = {
        id: 'user-1',
        email: 'test@example.com',
        displayName: 'Test User',
        avatar: null,
        role: UserRole.APPLICANT,
      }

      expect(hasRole(user, UserRole.ADMIN)).toBe(false)
    })

    it('should return false when user is null', () => {
      expect(hasRole(null, UserRole.ADMIN)).toBe(false)
    })
  })

  describe('canAccessApplication', () => {
    it('should return true for admin accessing any application', async () => {
      const user = {
        id: 'admin-1',
        email: 'admin@example.com',
        displayName: 'Admin User',
        avatar: null,
        role: UserRole.ADMIN,
      }

      const result = await canAccessApplication(user, 'app-1')

      expect(result).toBe(true)
    })

    it('should return true for agent accessing assigned application', async () => {
      const user = {
        id: 'agent-1',
        email: 'agent@example.com',
        displayName: 'Agent User',
        avatar: null,
        role: UserRole.AGENT,
      }

      const mockApplication = {
        id: 'app-1',
        assignedAgentId: 'agent-1',
      }

      mockPrisma.application.findFirst.mockResolvedValue(mockApplication)

      const result = await canAccessApplication(user, 'app-1')

      expect(mockPrisma.application.findFirst).toHaveBeenCalledWith({
        where: {
          id: 'app-1',
          assignedAgentId: 'agent-1',
        },
      })
      expect(result).toBe(true)
    })

    it('should return false for agent accessing unassigned application', async () => {
      const user = {
        id: 'agent-1',
        email: 'agent@example.com',
        displayName: 'Agent User',
        avatar: null,
        role: UserRole.AGENT,
      }

      mockPrisma.application.findFirst.mockResolvedValue(null)

      const result = await canAccessApplication(user, 'app-1')

      expect(result).toBe(false)
    })

    it('should return true for applicant accessing own application', async () => {
      const user = {
        id: 'applicant-1',
        email: 'applicant@example.com',
        displayName: 'Applicant User',
        avatar: null,
        role: UserRole.APPLICANT,
      }

      const mockApplication = {
        id: 'app-1',
        applicantId: 'applicant-1',
      }

      mockPrisma.application.findFirst.mockResolvedValue(mockApplication)

      const result = await canAccessApplication(user, 'app-1')

      expect(mockPrisma.application.findFirst).toHaveBeenCalledWith({
        where: {
          id: 'app-1',
          applicantId: 'applicant-1',
        },
      })
      expect(result).toBe(true)
    })

    it('should return false for applicant accessing other application', async () => {
      const user = {
        id: 'applicant-1',
        email: 'applicant@example.com',
        displayName: 'Applicant User',
        avatar: null,
        role: UserRole.APPLICANT,
      }

      mockPrisma.application.findFirst.mockResolvedValue(null)

      const result = await canAccessApplication(user, 'app-1')

      expect(result).toBe(false)
    })

    it('should return false for unknown role', async () => {
      const user = {
        id: 'user-1',
        email: 'user@example.com',
        displayName: 'User',
        avatar: null,
        role: 'UNKNOWN' as UserRole,
      }

      const result = await canAccessApplication(user, 'app-1')

      expect(result).toBe(false)
    })
  })
}) 