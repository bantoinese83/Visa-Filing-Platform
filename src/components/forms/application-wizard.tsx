'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, CheckCircle, Circle } from 'lucide-react'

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

interface ApplicationWizardProps {
  onComplete: (data: ApplicationData) => void
  initialData?: Partial<ApplicationData>
}

const steps = [
  { id: 1, title: 'Personal Information', description: 'Basic personal details' },
  { id: 2, title: 'Contact Information', description: 'Address and contact details' },
  { id: 3, title: 'Visa Details', description: 'Visa type and travel information' },
  { id: 4, title: 'Additional Information', description: 'Emergency contacts and special requirements' },
  { id: 5, title: 'Review & Submit', description: 'Review your application' }
]

export default function ApplicationWizard({ onComplete, initialData }: ApplicationWizardProps) {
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
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)
    try {
      await onComplete(formData)
      router.push('/dashboard/applications')
    } catch (error) {
      console.error('Error submitting application:', error)
    } finally {
      setIsSubmitting(false)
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
                <label htmlFor="firstName" className="block text-sm font-medium mb-2">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateFormData('firstName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium mb-2">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateFormData('lastName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm font-medium mb-2">Date of Birth *</label>
                <input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
              </div>
              <div>
                <label htmlFor="nationality" className="block text-sm font-medium mb-2">Nationality *</label>
                <input
                  id="nationality"
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => updateFormData('nationality', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.nationality ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your nationality"
                />
                {errors.nationality && <p className="text-red-500 text-sm mt-1">{errors.nationality}</p>}
              </div>
              <div>
                <label htmlFor="passportNumber" className="block text-sm font-medium mb-2">Passport Number *</label>
                <input
                  id="passportNumber"
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) => updateFormData('passportNumber', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.passportNumber ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your passport number"
                />
                {errors.passportNumber && <p className="text-red-500 text-sm mt-1">{errors.passportNumber}</p>}
              </div>
              <div>
                <label htmlFor="passportExpiry" className="block text-sm font-medium mb-2">Passport Expiry Date *</label>
                <input
                  id="passportExpiry"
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
                <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium mb-2">Address *</label>
                <input
                  id="address"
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
                  <label htmlFor="city" className="block text-sm font-medium mb-2">City *</label>
                  <input
                    id="city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter your city"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="country" className="block text-sm font-medium mb-2">Country *</label>
                  <input
                    id="country"
                    type="text"
                    value={formData.country}
                    onChange={(e) => updateFormData('country', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${errors.country ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter your country"
                  />
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>
                <div>
                  <label htmlFor="postalCode" className="block text-sm font-medium mb-2">Postal Code *</label>
                  <input
                    id="postalCode"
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
                <label htmlFor="visaType" className="block text-sm font-medium mb-2">Visa Type *</label>
                <select
                  id="visaType"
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
                  <option value="transit">Transit Visa</option>
                </select>
                {errors.visaType && <p className="text-red-500 text-sm mt-1">{errors.visaType}</p>}
              </div>
              <div>
                <label htmlFor="destination" className="block text-sm font-medium mb-2">Destination Country *</label>
                <input
                  id="destination"
                  type="text"
                  value={formData.destination}
                  onChange={(e) => updateFormData('destination', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.destination ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Enter destination country"
                />
                {errors.destination && <p className="text-red-500 text-sm mt-1">{errors.destination}</p>}
              </div>
              <div>
                <label htmlFor="purpose" className="block text-sm font-medium mb-2">Purpose of Travel *</label>
                <textarea
                  id="purpose"
                  value={formData.purpose}
                  onChange={(e) => updateFormData('purpose', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.purpose ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Describe the purpose of your travel"
                  rows={3}
                />
                {errors.purpose && <p className="text-red-500 text-sm mt-1">{errors.purpose}</p>}
              </div>
              <div>
                <label htmlFor="travelDate" className="block text-sm font-medium mb-2">Planned Travel Date *</label>
                <input
                  id="travelDate"
                  type="date"
                  value={formData.travelDate}
                  onChange={(e) => updateFormData('travelDate', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md ${errors.travelDate ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.travelDate && <p className="text-red-500 text-sm mt-1">{errors.travelDate}</p>}
              </div>
              <div>
                <label htmlFor="returnDate" className="block text-sm font-medium mb-2">Return Date (Optional)</label>
                <input
                  id="returnDate"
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
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="emergencyContact" className="block text-sm font-medium mb-2">Emergency Contact Name</label>
                  <input
                    id="emergencyContact"
                    type="text"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData('emergencyContact', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter emergency contact name"
                  />
                </div>
                <div>
                  <label htmlFor="emergencyPhone" className="block text-sm font-medium mb-2">Emergency Contact Phone</label>
                  <input
                    id="emergencyPhone"
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) => updateFormData('emergencyPhone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter emergency contact phone"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="specialRequirements" className="block text-sm font-medium mb-2">Special Requirements or Notes</label>
                <textarea
                  id="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={(e) => updateFormData('specialRequirements', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Any special requirements, medical conditions, or additional notes"
                  rows={4}
                />
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Review Your Application</h3>
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}</p>
                    <p><span className="font-medium">Date of Birth:</span> {formData.dateOfBirth}</p>
                    <p><span className="font-medium">Nationality:</span> {formData.nationality}</p>
                    <p><span className="font-medium">Passport Number:</span> {formData.passportNumber}</p>
                    <p><span className="font-medium">Passport Expiry:</span> {formData.passportExpiry}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Phone:</span> {formData.phone}</p>
                    <p><span className="font-medium">Address:</span> {formData.address}</p>
                    <p><span className="font-medium">City:</span> {formData.city}</p>
                    <p><span className="font-medium">Country:</span> {formData.country}</p>
                    <p><span className="font-medium">Postal Code:</span> {formData.postalCode}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Visa Details</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Visa Type:</span> {formData.visaType}</p>
                  <p><span className="font-medium">Destination:</span> {formData.destination}</p>
                  <p><span className="font-medium">Purpose:</span> {formData.purpose}</p>
                  <p><span className="font-medium">Travel Date:</span> {formData.travelDate}</p>
                  {formData.returnDate && <p><span className="font-medium">Return Date:</span> {formData.returnDate}</p>}
                </div>
              </div>
              {(formData.emergencyContact || formData.specialRequirements) && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Additional Information</h4>
                  <div className="space-y-2 text-sm">
                    {formData.emergencyContact && (
                      <p><span className="font-medium">Emergency Contact:</span> {formData.emergencyContact} ({formData.emergencyPhone})</p>
                    )}
                    {formData.specialRequirements && (
                      <p><span className="font-medium">Special Requirements:</span> {formData.specialRequirements}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep > step.id 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : currentStep === step.id 
                    ? 'bg-blue-500 border-blue-500 text-white' 
                    : 'bg-white border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{step.title}</p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {renderStepContent()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </button>

        <div className="flex space-x-3">
          {currentStep < steps.length ? (
            <button
              onClick={nextStep}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
} 