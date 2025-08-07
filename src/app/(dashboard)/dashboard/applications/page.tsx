import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { ApplicationStatus } from '@prisma/client'
import Link from 'next/link'
import { Plus, Search, Filter, Download, Eye, Edit } from 'lucide-react'

export default async function ApplicationsPage({
  searchParams
}: {
  searchParams: Promise<{ status?: string; search?: string }>
}) {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  // Await searchParams before using its properties
  const params = await searchParams

  // Get user's applications with filtering
  const whereClause: any = { applicantId: user.id }
  
  if (params.status && params.status !== 'all') {
    whereClause.status = params.status as ApplicationStatus
  }
  
  if (params.search) {
    whereClause.OR = [
      { applicationNumber: { contains: params.search, mode: 'insensitive' } },
      { visaType: { contains: params.search, mode: 'insensitive' } },
      { destination: { contains: params.search, mode: 'insensitive' } }
    ]
  }

  const applications = await prisma.application.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
    include: {
      documents: {
        select: { id: true, status: true }
      },
      payments: {
        select: { id: true, status: true, amount: true }
      }
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'text-green-600 bg-green-100'
      case 'APPROVED':
        return 'text-blue-600 bg-blue-100'
      case 'REJECTED':
        return 'text-red-600 bg-red-100'
      case 'UNDER_REVIEW':
        return 'text-yellow-600 bg-yellow-100'
      case 'DRAFT':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getDocumentsProgress = (documents: any[]) => {
    const total = documents.length
    const approved = documents.filter(doc => doc.status === 'APPROVED').length
    return total > 0 ? Math.round((approved / total) * 100) : 0
  }

  const getPaymentsProgress = (payments: any[]) => {
    const total = payments.length
    const completed = payments.filter(payment => payment.status === 'COMPLETED').length
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
          <p className="text-gray-600">Track and manage your visa applications</p>
        </div>
        <Link
          href="/dashboard/new-application"
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Application
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search applications..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                defaultValue={params.search}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              defaultValue={params.status || 'all'}
            >
              <option value="all">All Status</option>
              <option value="DRAFT">Draft</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="COMPLETED">Completed</option>
            </select>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          Showing {applications.length} application{applications.length !== 1 ? 's' : ''}
          {params.search || params.status
            ? ` filtered by ${params.search ? `"${params.search}"` : ''}${params.search && params.status ? ' and ' : ''}${params.status && params.status !== 'all' ? `status: ${params.status}` : ''}`
            : ''}
        </span>
        {!params.search && !params.status && applications.length > 0 && (
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <Download className="w-4 h-4" />
            Export
          </button>
        )}
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600 mb-4">
              {params.search || params.status
                ? 'Try adjusting your search criteria or filters.'
                : 'Get started by creating your first visa application.'}
            </p>
            {!params.search && !params.status && (
              <Link
                href="/dashboard/new-application"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Application
              </Link>
            )}
          </div>
        ) : (
          applications.map((application) => (
            <div key={application.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {application.visaType} Visa - {application.destination}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                      {application.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Application #{application.applicationNumber} • Created {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Documents Progress</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${getDocumentsProgress(application.documents)}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{getDocumentsProgress(application.documents)}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Payments Progress</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${getPaymentsProgress(application.payments)}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{getPaymentsProgress(application.payments)}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                      <p className="text-sm font-medium text-gray-900">
                        {formatCurrency(application.payments.reduce((sum, payment) => sum + Number(payment.amount), 0))}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/applications/${application.id}`}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/dashboard/applications/${application.id}/edit`}
                    className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
} 