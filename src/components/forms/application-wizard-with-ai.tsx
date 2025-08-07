'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, CheckCircle, Circle, Brain, AlertCircle } from 'lucide-react'
import { AIFormValidator } from '@/components/ai/ai-form-validator'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface ApplicationData {
  // Personal Information
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  passportNumber: string
  passportExpiry: string
  
  // Contact Information
  phone: string
  address: string
  city: string
  country: string
  postalCode: string
  
  // Visa Details
  visaType: string
  destination: string
  purpose: string
  travelDate: string
  returnDate: string
  
  // Additional Information
  emergencyContact: string
  emergencyPhone: string
  specialRequirements: string
}

interface AIFormValidation {
  isValid: boolean
  errors: string[]
  suggestions: string[]
  confidence: number
  missingFields: string[]
  dataQuality: number
}

interface ApplicationWizardWithAIProps {
  onComplete: (data: ApplicationData) => void
  initialData?: Partial<ApplicationData>
}

const steps = [
  { id: 1, title: 'Personal Information', description: 'Basic personal details' },
  { id: 2, title: 'Contact Information', description: 'Address and contact details' },
  { id: 3, title: 'Visa Details', description: 'Visa type and travel information' },
  { id: 4, title: 'Additional Information', description: 'Emergency contacts and special requirements' },
  { id: 5, title: 'AI Validation', description: 'AI-powered form validation' },
  { id: 6, title: 'Review & Submit', description: 'Review your application' }
]

export default function ApplicationWizardWithAI({ onComplete, initialData }: ApplicationWizardWithAIProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<ApplicationData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    passportNumber: '',
    passportExpiry: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    visaType: '',
    destination: '',
    purpose: '',
    travelDate: '',
    returnDate: '',
    emergencyContact: '',
    emergencyPhone: '',
    specialRequirements: '',
    ...initialData
  })
  const [errors, setErrors] = useState<Partial<ApplicationData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [aiValidation, setAiValidation] = useState<AIFormValidation | null>(null)
  const [showAiValidation, setShowAiValidation] = useState(false)
  const router = useRouter()

  const updateFormData = (field: keyof ApplicationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<ApplicationData> = {}

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
        if (!formData.nationality.trim()) newErrors.nationality = 'Nationality is required'
        if (!formData.passportNumber.trim()) newErrors.passportNumber = 'Passport number is required'
        if (!formData.passportExpiry) newErrors.passportExpiry = 'Passport expiry date is required'
        break
      case 2:
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
        if (!formData.address.trim()) newErrors.address = 'Address is required'
        if (!formData.city.trim()) newErrors.city = 'City is required'
        if (!formData.country.trim()) newErrors.country = 'Country is required'
        if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required'
        break
      case 3:
        if (!formData.visaType.trim()) newErrors.visaType = 'Visa type is required'
        if (!formData.destination.trim()) newErrors.destination = 'Destination is required'
        if (!formData.purpose.trim()) newErrors.purpose = 'Purpose of travel is required'
        if (!formData.travelDate) newErrors.travelDate = 'Travel date is required'
        break
      case 4:
        if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact is required'
        if (!formData.emergencyPhone.trim()) newErrors.emergencyPhone = 'Emergency phone is required'
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 4) {
        // Show AI validation step
        setShowAiValidation(true)
        setCurrentStep(5)
      } else if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await onComplete(formData)
    } catch (error) {
      console.error('Error submitting application:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAiValidationComplete = (validation: AIFormValidation) => {
    setAiValidation(validation)
    if (validation.isValid) {
      setCurrentStep(6)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">First Name *</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateFormData('firstName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Last Name *</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateFormData('lastName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date of Birth *</label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Nationality *</label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => updateFormData('nationality', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.nationality ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your nationality"
                />
                {errors.nationality && <p className="text-red-500 text-sm mt-1">{errors.nationality}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Passport Number *</label>
                <input
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) => updateFormData('passportNumber', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.passportNumber ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your passport number"
                />
                {errors.passportNumber && <p className="text-red-500 text-sm mt-1">{errors.passportNumber}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Passport Expiry Date *</label>
                <input
                  type="date"
                  value={formData.passportExpiry}
                  onChange={(e) => updateFormData('passportExpiry', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.passportExpiry ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.passportExpiry && <p className="text-red-500 text-sm mt-1">{errors.passportExpiry}</p>}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => updateFormData('address', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your address"
                />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter your city"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Country *</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => updateFormData('country', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${errors.country ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter your country"
                  />
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Postal Code *</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => updateFormData('postalCode', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${errors.postalCode ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter your postal code"
                  />
                  {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Visa Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Visa Type *</label>
                <select
                  value={formData.visaType}
                  onChange={(e) => updateFormData('visaType', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.visaType ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select visa type</option>
                  <option value="tourist">Tourist Visa</option>
                  <option value="business">Business Visa</option>
                  <option value="student">Student Visa</option>
                  <option value="work">Work Visa</option>
                  <option value="family">Family Visa</option>
                </select>
                {errors.visaType && <p className="text-red-500 text-sm mt-1">{errors.visaType}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Destination *</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => updateFormData('destination', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.destination ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter destination country"
                />
                {errors.destination && <p className="text-red-500 text-sm mt-1">{errors.destination}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Purpose of Travel *</label>
                <textarea
                  value={formData.purpose}
                  onChange={(e) => updateFormData('purpose', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.purpose ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Describe the purpose of your travel"
                  rows={3}
                />
                {errors.purpose && <p className="text-red-500 text-sm mt-1">{errors.purpose}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Travel Date *</label>
                <input
                  type="date"
                  value={formData.travelDate}
                  onChange={(e) => updateFormData('travelDate', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.travelDate ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.travelDate && <p className="text-red-500 text-sm mt-1">{errors.travelDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Return Date</label>
                <input
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => updateFormData('returnDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Emergency Contact *</label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => updateFormData('emergencyContact', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.emergencyContact ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter emergency contact name"
                />
                {errors.emergencyContact && <p className="text-red-500 text-sm mt-1">{errors.emergencyContact}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Emergency Phone *</label>
                <input
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={(e) => updateFormData('emergencyPhone', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.emergencyPhone ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter emergency phone number"
                />
                {errors.emergencyPhone && <p className="text-red-500 text-sm mt-1">{errors.emergencyPhone}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Special Requirements</label>
                <textarea
                  value={formData.specialRequirements}
                  onChange={(e) => updateFormData('specialRequirements', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Any special requirements or additional information"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold">AI-Powered Form Validation</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Our AI will analyze your application form to ensure completeness, accuracy, and compliance with visa requirements.
            </p>
            <AIFormValidator
              formData={formData}
              visaType={formData.visaType}
              onValidationComplete={handleAiValidationComplete}
            />
          </div>
        )

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Review Your Application</h3>
            
            {/* AI Validation Summary */}
            {aiValidation && (
              <Card className="mb-6">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <h4 className="font-medium">AI Validation Results</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Validation:</span>
                      <Badge variant={aiValidation.isValid ? 'default' : 'destructive'}>
                        {aiValidation.isValid ? 'Valid' : 'Invalid'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Data Quality:</span>
                      <span className="text-sm font-bold">{aiValidation.dataQuality}/10</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Confidence:</span>
                      <span className="text-sm font-bold">{Math.round(aiValidation.confidence * 100)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Missing Fields:</span>
                      <Badge variant="outline">{aiValidation.missingFields.length}</Badge>
                    </div>
                  </div>
                  {aiValidation.suggestions.length > 0 && (
                    <div>
                      <h5 className="font-medium text-sm mb-2">AI Suggestions:</h5>
                      <ul className="space-y-1">
                        {aiValidation.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-blue-600 flex items-start gap-2">
                            <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Form Data Review */}
            <div className="space-y-4">
              <h4 className="font-medium">Personal Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}
                </div>
                <div>
                  <span className="font-medium">Date of Birth:</span> {formData.dateOfBirth}
                </div>
                <div>
                  <span className="font-medium">Nationality:</span> {formData.nationality}
                </div>
                <div>
                  <span className="font-medium">Passport Number:</span> {formData.passportNumber}
                </div>
              </div>

              <h4 className="font-medium">Contact Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Phone:</span> {formData.phone}
                </div>
                <div>
                  <span className="font-medium">Address:</span> {formData.address}
                </div>
                <div>
                  <span className="font-medium">City:</span> {formData.city}
                </div>
                <div>
                  <span className="font-medium">Country:</span> {formData.country}
                </div>
              </div>

              <h4 className="font-medium">Visa Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Visa Type:</span> {formData.visaType}
                </div>
                <div>
                  <span className="font-medium">Destination:</span> {formData.destination}
                </div>
                <div>
                  <span className="font-medium">Travel Date:</span> {formData.travelDate}
                </div>
                <div>
                  <span className="font-medium">Purpose:</span> {formData.purpose}
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                currentStep >= step.id
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white border-gray-300 text-gray-500'
              }`}>
                {currentStep > step.id ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-2 ${
                  currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {steps.map((step) => (
            <div key={step.id} className="text-center">
              <p className={`text-xs font-medium ${
                currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {step.title}
              </p>
              <p className="text-xs text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          onClick={prevStep}
          disabled={currentStep === 1}
          variant="outline"
          className="flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>

        {currentStep === steps.length ? (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        ) : (
          <Button
            onClick={nextStep}
            disabled={currentStep === 5 && !aiValidation?.isValid}
            className="flex items-center gap-2"
          >
            {currentStep === 5 ? 'Continue to Review' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
} 