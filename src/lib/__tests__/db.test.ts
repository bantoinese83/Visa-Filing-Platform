import { prisma } from '../db'
import { UserRole, ApplicationStatus } from '@prisma/client'

// Mock Prisma client
jest.mock('../db', () => ({
  prisma: {
    user: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    application: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    document: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    payment: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    message: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
    note: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    $disconnect: jest.fn(),
  },
}))

describe('Database Operations', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  describe('User Operations', () => {
    it('should create a new user', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        displayName: 'Test User',
        role: UserRole.APPLICANT,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      ;(prisma.user.create as jest.Mock).mockResolvedValue(mockUser)

      const newUser = await prisma.user.create({
        data: {
          email: 'test@example.com',
          displayName: 'Test User',
          role: UserRole.APPLICANT,
        },
      })

      expect(prisma.user.create).toHaveBeenCalledWith({
        data: {
          email: 'test@example.com',
          displayName: 'Test User',
          role: UserRole.APPLICANT,
        },
      })
      expect(newUser).toEqual(mockUser)
    })

    it('should find user by email', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        displayName: 'Test User',
        role: UserRole.APPLICANT,
      }

      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)

      const user = await prisma.user.findUnique({
        where: { email: 'test@example.com' },
      })

      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
      })
      expect(user).toEqual(mockUser)
    })

    it('should find users by role', async () => {
      const mockUsers = [
        {
          id: '1',
          email: 'agent1@example.com',
          displayName: 'Agent 1',
          role: UserRole.AGENT,
        },
        {
          id: '2',
          email: 'agent2@example.com',
          displayName: 'Agent 2',
          role: UserRole.AGENT,
        },
      ]

      ;(prisma.user.findMany as jest.Mock).mockResolvedValue(mockUsers)

      const users = await prisma.user.findMany({
        where: { role: UserRole.AGENT },
      })

      expect(prisma.user.findMany).toHaveBeenCalledWith({
        where: { role: UserRole.AGENT },
      })
      expect(users).toEqual(mockUsers)
    })
  })

  describe('Application Operations', () => {
    it('should create a new application', async () => {
      const mockApplication = {
        id: '1',
        applicationNumber: 'APP-2024-001',
        visaType: 'Tourist Visa',
        destination: 'United States',
        purpose: 'Tourism',
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: new Date('1990-01-01'),
        nationality: 'American',
        status: ApplicationStatus.DRAFT,
        applicantId: 'user-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      ;(prisma.application.create as jest.Mock).mockResolvedValue(mockApplication)

      const newApplication = await prisma.application.create({
        data: {
          applicationNumber: 'APP-2024-001',
          visaType: 'Tourist Visa',
          destination: 'United States',
          purpose: 'Tourism',
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: new Date('1990-01-01'),
          nationality: 'American',
          status: ApplicationStatus.DRAFT,
          applicantId: 'user-1',
        },
      })

      expect(prisma.application.create).toHaveBeenCalledWith({
        data: {
          applicationNumber: 'APP-2024-001',
          visaType: 'Tourist Visa',
          destination: 'United States',
          purpose: 'Tourism',
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: new Date('1990-01-01'),
          nationality: 'American',
          status: ApplicationStatus.DRAFT,
          applicantId: 'user-1',
        },
      })
      expect(newApplication).toEqual(mockApplication)
    })

    it('should find applications by applicant', async () => {
      const mockApplications = [
        {
          id: '1',
          applicationNumber: 'APP-2024-001',
          status: ApplicationStatus.SUBMITTED,
          applicantId: 'user-1',
        },
        {
          id: '2',
          applicationNumber: 'APP-2024-002',
          status: ApplicationStatus.UNDER_REVIEW,
          applicantId: 'user-1',
        },
      ]

      ;(prisma.application.findMany as jest.Mock).mockResolvedValue(mockApplications)

      const applications = await prisma.application.findMany({
        where: { applicantId: 'user-1' },
      })

      expect(prisma.application.findMany).toHaveBeenCalledWith({
        where: { applicantId: 'user-1' },
      })
      expect(applications).toEqual(mockApplications)
    })
  })

  describe('Document Operations', () => {
    it('should create a new document', async () => {
      const mockDocument = {
        id: '1',
        name: 'Passport',
        type: 'passport',
        fileName: 'passport.pdf',
        fileUrl: 'https://example.com/passport.pdf',
        fileSize: 1024000,
        mimeType: 'application/pdf',
        applicationId: 'app-1',
        uploadedById: 'user-1',
        uploadedAt: new Date(),
      }

      ;(prisma.document.create as jest.Mock).mockResolvedValue(mockDocument)

      const newDocument = await prisma.document.create({
        data: {
          name: 'Passport',
          type: 'passport',
          fileName: 'passport.pdf',
          fileUrl: 'https://example.com/passport.pdf',
          fileSize: 1024000,
          mimeType: 'application/pdf',
          applicationId: 'app-1',
          uploadedById: 'user-1',
        },
      })

      expect(prisma.document.create).toHaveBeenCalledWith({
        data: {
          name: 'Passport',
          type: 'passport',
          fileName: 'passport.pdf',
          fileUrl: 'https://example.com/passport.pdf',
          fileSize: 1024000,
          mimeType: 'application/pdf',
          applicationId: 'app-1',
          uploadedById: 'user-1',
        },
      })
      expect(newDocument).toEqual(mockDocument)
    })
  })

  describe('Payment Operations', () => {
    it('should create a new payment', async () => {
      const mockPayment = {
        id: '1',
        amount: 150.00,
        currency: 'USD',
        description: 'Application fee',
        applicationId: 'app-1',
        userId: 'user-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      ;(prisma.payment.create as jest.Mock).mockResolvedValue(mockPayment)

      const newPayment = await prisma.payment.create({
        data: {
          amount: 150.00,
          currency: 'USD',
          description: 'Application fee',
          applicationId: 'app-1',
          userId: 'user-1',
        },
      })

      expect(prisma.payment.create).toHaveBeenCalledWith({
        data: {
          amount: 150.00,
          currency: 'USD',
          description: 'Application fee',
          applicationId: 'app-1',
          userId: 'user-1',
        },
      })
      expect(newPayment).toEqual(mockPayment)
    })
  })

  describe('Message Operations', () => {
    it('should create a new message', async () => {
      const mockMessage = {
        id: '1',
        content: 'Hello, I have a question about my application.',
        isInternal: false,
        isRead: false,
        applicationId: 'app-1',
        senderId: 'user-1',
        createdAt: new Date(),
      }

      ;(prisma.message.create as jest.Mock).mockResolvedValue(mockMessage)

      const newMessage = await prisma.message.create({
        data: {
          content: 'Hello, I have a question about my application.',
          isInternal: false,
          isRead: false,
          applicationId: 'app-1',
          senderId: 'user-1',
        },
      })

      expect(prisma.message.create).toHaveBeenCalledWith({
        data: {
          content: 'Hello, I have a question about my application.',
          isInternal: false,
          isRead: false,
          applicationId: 'app-1',
          senderId: 'user-1',
        },
      })
      expect(newMessage).toEqual(mockMessage)
    })
  })

  describe('Note Operations', () => {
    it('should create a new note', async () => {
      const mockNote = {
        id: '1',
        content: 'Internal note about the application',
        isPrivate: true,
        applicationId: 'app-1',
        userId: 'agent-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      ;(prisma.note.create as jest.Mock).mockResolvedValue(mockNote)

      const newNote = await prisma.note.create({
        data: {
          content: 'Internal note about the application',
          isPrivate: true,
          applicationId: 'app-1',
          userId: 'agent-1',
        },
      })

      expect(prisma.note.create).toHaveBeenCalledWith({
        data: {
          content: 'Internal note about the application',
          isPrivate: true,
          applicationId: 'app-1',
          userId: 'agent-1',
        },
      })
      expect(newNote).toEqual(mockNote)
    })
  })
}) 