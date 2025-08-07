import { UserRole, ApplicationStatus, DocumentStatus, PaymentStatus } from '@prisma/client'

// User types
export interface User {
  id: string
  email: string
  displayName?: string
  avatar?: string
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserData {
  email: string
  displayName?: string
  role?: UserRole
}

export interface UpdateUserData {
  displayName?: string
  avatar?: string
  role?: UserRole
  isActive?: boolean
}

// Application types
export interface Application {
  id: string
  applicationNumber: string
  visaType: string
  destination: string
  purpose: string
  travelDate?: Date
  returnDate?: Date
  firstName: string
  lastName: string
  dateOfBirth: Date
  nationality: string
  passportNumber?: string
  passportExpiry?: Date
  phone?: string
  address?: string
  city?: string
  country?: string
  postalCode?: string
  status: ApplicationStatus
  priority: string
  estimatedProcessingTime?: number
  totalCost?: number
  paidAmount?: number
  submittedAt?: Date
  reviewedAt?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
  applicantId: string
  assignedAgentId?: string
}

export interface CreateApplicationData {
  visaType: string
  destination: string
  purpose: string
  travelDate?: Date
  returnDate?: Date
  firstName: string
  lastName: string
  dateOfBirth: Date
  nationality: string
  passportNumber?: string
  passportExpiry?: Date
  phone?: string
  address?: string
  city?: string
  country?: string
  postalCode?: string
}

export interface UpdateApplicationData {
  visaType?: string
  destination?: string
  purpose?: string
  travelDate?: Date
  returnDate?: Date
  firstName?: string
  lastName?: string
  dateOfBirth?: Date
  nationality?: string
  passportNumber?: string
  passportExpiry?: Date
  phone?: string
  address?: string
  city?: string
  country?: string
  postalCode?: string
  status?: ApplicationStatus
  priority?: string
  assignedAgentId?: string
}

// Document types
export interface Document {
  id: string
  name: string
  type: string
  fileName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  status: DocumentStatus
  isRequired: boolean
  uploadedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
  rejectionReason?: string
  applicationId: string
  uploadedById: string
}

export interface CreateDocumentData {
  name: string
  type: string
  fileName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  isRequired?: boolean
}

// Payment types
export interface Payment {
  id: string
  stripePaymentId?: string
  amount: number
  currency: string
  status: PaymentStatus
  description?: string
  paidAt?: Date
  refundedAt?: Date
  refundAmount?: number
  applicationId: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface CreatePaymentData {
  amount: number
  currency?: string
  description?: string
  applicationId: string
}

// Message types
export interface Message {
  id: string
  content: string
  isInternal: boolean
  isRead: boolean
  applicationId: string
  senderId: string
  createdAt: Date
}

export interface CreateMessageData {
  content: string
  isInternal?: boolean
  applicationId: string
}

// Note types
export interface Note {
  id: string
  content: string
  isPrivate: boolean
  applicationId?: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateNoteData {
  content: string
  isPrivate?: boolean
  applicationId?: string
}

// Visa Type types
export interface VisaType {
  id: string
  name: string
  description?: string
  baseCost: number
  processingTime: number
  isActive: boolean
  requiredDocuments: string[]
  createdAt: Date
  updatedAt: Date
}

export interface CreateVisaTypeData {
  name: string
  description?: string
  baseCost: number
  processingTime: number
  requiredDocuments: string[]
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Dashboard types
export interface DashboardStats {
  totalApplications: number
  pendingApplications: number
  completedApplications: number
  totalRevenue: number
  averageProcessingTime: number
}

export interface ApplicationWithRelations extends Application {
  applicant: User
  assignedAgent?: User
  documents: Document[]
  payments: Payment[]
  messages: Message[]
  notes: Note[]
}

// Form types
export interface ApplicationFormData {
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    nationality: string
    passportNumber?: string
    passportExpiry?: string
  }
  contactInfo: {
    phone?: string
    address?: string
    city?: string
    country?: string
    postalCode?: string
  }
  travelInfo: {
    visaType: string
    destination: string
    purpose: string
    travelDate?: string
    returnDate?: string
  }
}

// Filter and search types
export interface ApplicationFilters {
  status?: ApplicationStatus[]
  priority?: string[]
  assignedAgentId?: string
  dateFrom?: Date
  dateTo?: Date
  search?: string
}

export interface UserFilters {
  role?: UserRole[]
  isActive?: boolean
  search?: string
}

// Notification types
export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  isRead: boolean
  createdAt: Date
  userId: string
}

// File upload types
export interface FileUploadResponse {
  url: string
  fileName: string
  fileSize: number
  mimeType: string
}

// Stripe types
export interface StripePaymentIntent {
  id: string
  amount: number
  currency: string
  status: string
  client_secret: string
}

// AI types
export interface AIDocumentAnalysis {
  isValid: boolean
  confidence: number
  issues: string[]
  suggestions: string[]
}

export interface AIFormValidation {
  isValid: boolean
  errors: string[]
  suggestions: string[]
} 