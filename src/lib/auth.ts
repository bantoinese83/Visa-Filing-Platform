import { auth } from '@/auth'
import { UserRole } from '@prisma/client'
import { prisma } from './db'

export interface AuthUser {
  id: string
  email: string
  displayName?: string | null
  avatar?: string | null
  role: UserRole
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return null
    }

    // Get user from database to get additional data
    const dbUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        displayName: true,
        avatar: true,
        role: true,
      },
    })

    if (!dbUser) {
      // Create user in database if they don't exist
      const newUser = await prisma.user.create({
        data: {
          id: session.user.id,
          email: session.user.email || '',
          displayName: session.user.name || session.user.email?.split('@')[0],
          avatar: session.user.image,
          role: session.user.role || UserRole.APPLICANT,
        },
        select: {
          id: true,
          email: true,
          displayName: true,
          avatar: true,
          role: true,
        },
      })
      return newUser
    }

    return dbUser
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Authentication required')
  }
  return user
}

export async function requireRole(requiredRole: UserRole): Promise<AuthUser> {
  const user = await requireAuth()
  if (user.role !== requiredRole && user.role !== UserRole.ADMIN) {
    throw new Error(`Access denied. Required role: ${requiredRole}`)
  }
  return user
}

export function hasRole(user: AuthUser | null, role: UserRole): boolean {
  if (!user) return false
  return user.role === role || user.role === UserRole.ADMIN
}

export async function canAccessApplication(user: AuthUser, applicationId: string): Promise<boolean> {
  // Admins can access all applications
  if (user.role === UserRole.ADMIN) return true

  // Agents can access applications assigned to them
  if (user.role === UserRole.AGENT) {
    const application = await prisma.application.findFirst({
      where: {
        id: applicationId,
        assignedAgentId: user.id,
      },
    })
    return !!application
  }

  // Applicants can only access their own applications
  if (user.role === UserRole.APPLICANT) {
    const application = await prisma.application.findFirst({
      where: {
        id: applicationId,
        applicantId: user.id,
      },
    })
    return !!application
  }

  return false
} 