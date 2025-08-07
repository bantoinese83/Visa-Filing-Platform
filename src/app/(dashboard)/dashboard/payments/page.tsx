import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { CreditCard, DollarSign, Download, Eye, TrendingUp, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function PaymentsPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  // Get user's payments
  const payments = await prisma.payment.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      application: {
        select: {
          id: true,
          visaType: true,
          destination: true,
          applicationNumber: true
        }
      }
    },
    take: 20
  })

  // Calculate payment statistics
  const totalPaid = payments
    .filter(p => p.status === 'COMPLETED')
    .reduce((sum, p) => sum + Number(p.amount), 0)

  const pendingAmount = payments
    .filter(p => p.status === 'PENDING')
    .reduce((sum, p) => sum + Number(p.amount), 0)

  const completedPayments = payments.filter(p => p.status === 'COMPLETED').length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-lg text-gray-600 mt-2">Manage your payment history and invoices</p>
        </div>
        <Button className="saas-button-primary">
          <CreditCard className="h-4 w-4 mr-2" />
          Make Payment
        </Button>
      </div>

      {/* Payment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="saas-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Paid</p>
              <p className="text-2xl font-bold text-success">${totalPaid.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-success" />
            </div>
          </div>
        </div>
        
        <div className="saas-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Amount</p>
              <p className="text-2xl font-bold text-warning">${pendingAmount.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-warning" />
            </div>
          </div>
        </div>
        
        <div className="saas-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed Payments</p>
              <p className="text-2xl font-bold text-primary">{completedPayments}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="saas-card overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>
          <p className="text-sm text-gray-600 mt-1">All your payment transactions</p>
        </div>
        
        {payments.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CreditCard className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No payments yet</h3>
            <p className="text-gray-600 mb-6">Your payment history will appear here once you make your first payment.</p>
            <Button className="saas-button-primary">
              <CreditCard className="h-4 w-4 mr-2" />
              Make Payment
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="saas-table">
              <thead className="bg-gray-50">
                <tr>
                  <th className="saas-table-header">Payment</th>
                  <th className="saas-table-header">Application</th>
                  <th className="saas-table-header">Amount</th>
                  <th className="saas-table-header">Status</th>
                  <th className="saas-table-header">Date</th>
                  <th className="saas-table-header">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="saas-table-cell">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {payment.stripePaymentId ? `Stripe: ${payment.stripePaymentId.slice(-8)}` : `Payment #${payment.id.slice(-8)}`}
                          </div>
                          <div className="text-sm text-gray-500">{payment.description || 'Visa application payment'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="saas-table-cell">
                      <div>
                        <div className="font-medium text-gray-900">
                          {payment.application?.visaType} - {payment.application?.destination}
                        </div>
                        <div className="text-sm text-gray-500">
                          #{payment.application?.applicationNumber}
                        </div>
                      </div>
                    </td>
                    <td className="saas-table-cell">
                      <div className="font-semibold text-gray-900">
                        ${Number(payment.amount).toFixed(2)} {payment.currency}
                      </div>
                    </td>
                    <td className="saas-table-cell">
                      <span className={`saas-badge ${
                        payment.status === 'COMPLETED' ? 'saas-badge-success' :
                        payment.status === 'PENDING' ? 'saas-badge-warning' :
                        payment.status === 'FAILED' ? 'saas-badge-error' :
                        'saas-badge-info'
                      }`}>
                        {payment.status.toLowerCase()}
                      </span>
                    </td>
                    <td className="saas-table-cell text-sm text-gray-500">
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>
                    <td className="saas-table-cell">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="saas-button-secondary"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="saas-button-secondary"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Methods */}
      <div className="saas-card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Credit/Debit Card</h4>
                <p className="text-sm text-gray-600">Visa, Mastercard, American Express</p>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-success" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Bank Transfer</h4>
                <p className="text-sm text-gray-600">Direct bank transfer available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 