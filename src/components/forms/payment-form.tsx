'use client'

import { useState } from 'react'
import { CreditCard, Lock, Shield, CheckCircle, AlertCircle } from 'lucide-react'

interface PaymentFormProps {
  applicationId: string
  amount: number
  currency: string
  description: string
  onPaymentSuccess: (paymentId: string) => void
  onPaymentError: (error: string) => void
}

interface PaymentMethod {
  id: string
  type: 'card' | 'bank_transfer' | 'digital_wallet'
  name: string
  description: string
  icon: string
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'card',
    type: 'card',
    name: 'Credit/Debit Card',
    description: 'Visa, Mastercard, American Express',
    icon: '💳'
  },
  {
    id: 'bank_transfer',
    type: 'bank_transfer',
    name: 'Bank Transfer',
    description: 'Direct bank transfer',
    icon: '🏦'
  },
  {
    id: 'digital_wallet',
    type: 'digital_wallet',
    name: 'Digital Wallet',
    description: 'PayPal, Apple Pay, Google Pay',
    icon: '📱'
  }
]

export default function PaymentForm({
  applicationId,
  amount,
  currency,
  description,
  onPaymentSuccess,
  onPaymentError
}: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('card')
  const [isProcessing, setIsProcessing] = useState(false)
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase()
    }).format(amount / 100) // Assuming amount is in cents
  }

  const validateCardDetails = () => {
    const newErrors: Record<string, string> = {}

    if (!cardDetails.number.replace(/\s/g, '').match(/^\d{16}$/)) {
      newErrors.number = 'Please enter a valid 16-digit card number'
    }

    if (!cardDetails.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
      newErrors.expiry = 'Please enter expiry date in MM/YY format'
    }

    if (!cardDetails.cvc.match(/^\d{3,4}$/)) {
      newErrors.cvc = 'Please enter a valid CVC'
    }

    if (!cardDetails.name.trim()) {
      newErrors.name = 'Please enter the cardholder name'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  const handleCardInputChange = (field: string, value: string) => {
    let formattedValue = value
    
    if (field === 'number') {
      formattedValue = formatCardNumber(value)
    } else if (field === 'expiry') {
      formattedValue = formatExpiry(value)
    }

    setCardDetails(prev => ({ ...prev, [field]: formattedValue }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handlePayment = async () => {
    if (selectedMethod === 'card' && !validateCardDetails()) {
      return
    }

    setIsProcessing(true)
    setErrors({})

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real implementation, this would call your Stripe API
      const paymentId = `pay_${Date.now()}`
      onPaymentSuccess(paymentId)
    } catch (error) {
      onPaymentError('Payment failed. Please try again.')
      console.error('Payment error:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Payment Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Application Fee</span>
            <span className="font-medium">{formatCurrency(amount, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Processing Fee</span>
            <span className="font-medium">{formatCurrency(amount * 0.029 + 30, currency)}</span>
          </div>
          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-lg font-semibold text-blue-600">
                {formatCurrency(amount + (amount * 0.029) + 30, currency)}
              </span>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">{description}</p>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Payment Method</h3>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedMethod === method.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={selectedMethod === method.id}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="sr-only"
              />
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{method.icon}</span>
                <div>
                  <p className="font-medium text-gray-900">{method.name}</p>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Card Details Form */}
      {selectedMethod === 'card' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Card Number</label>
              <input
                type="text"
                value={cardDetails.number}
                onChange={(e) => handleCardInputChange('number', e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.number ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.number && <p className="text-red-500 text-sm mt-1">{errors.number}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiry Date</label>
                <input
                  type="text"
                  value={cardDetails.expiry}
                  onChange={(e) => handleCardInputChange('expiry', e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.expiry ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVC</label>
                <input
                  type="text"
                  value={cardDetails.cvc}
                  onChange={(e) => handleCardInputChange('cvc', e.target.value)}
                  placeholder="123"
                  maxLength={4}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.cvc ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.cvc && <p className="text-red-500 text-sm mt-1">{errors.cvc}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Cardholder Name</label>
              <input
                type="text"
                value={cardDetails.name}
                onChange={(e) => handleCardInputChange('name', e.target.value)}
                placeholder="John Doe"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-blue-600" />
          <div>
            <h4 className="font-medium text-blue-800">Secure Payment</h4>
            <p className="text-sm text-blue-700">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Button */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing Payment...
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 mr-2" />
              Pay {formatCurrency(amount + (amount * 0.029) + 30, currency)}
            </>
          )}
        </button>
        
        <p className="text-xs text-gray-500 text-center mt-3">
          By clicking "Pay", you agree to our terms of service and privacy policy.
        </p>
      </div>

      {/* Payment Methods Info */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center space-x-4 text-gray-400">
          <span className="text-sm">We accept:</span>
          <div className="flex items-center space-x-2">
            <span className="text-lg">💳</span>
            <span className="text-lg">🏦</span>
            <span className="text-lg">📱</span>
          </div>
        </div>
      </div>
    </div>
  )
} 