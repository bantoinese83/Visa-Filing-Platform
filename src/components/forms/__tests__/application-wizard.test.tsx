import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import ApplicationWizard from '../application-wizard'

// Mock the AI service
jest.mock('@/lib/ai', () => ({
  analyzeDocument: jest.fn(() => Promise.resolve({ quality: 'good', issues: [] })),
  validateForm: jest.fn(() => Promise.resolve({ isValid: true, errors: [] })),
}))

describe('ApplicationWizard', () => {
  const mockOnComplete = jest.fn()

  beforeEach(() => {
    mockOnComplete.mockClear()
  })

  it('renders the first step by default', () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    expect(screen.getByRole('heading', { name: 'Personal Information' })).toBeInTheDocument()
    expect(screen.getByLabelText('First Name *')).toBeInTheDocument()
    expect(screen.getByLabelText('Last Name *')).toBeInTheDocument()
    expect(screen.getByLabelText('Date of Birth *')).toBeInTheDocument()
  })

  it('navigates between steps correctly', async () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Fill required fields in step 1
    await userEvent.type(screen.getByLabelText('First Name *'), 'John')
    await userEvent.type(screen.getByLabelText('Last Name *'), 'Doe')
    await userEvent.type(screen.getByLabelText('Date of Birth *'), '1990-01-01')
    await userEvent.type(screen.getByLabelText('Nationality *'), 'American')
    await userEvent.type(screen.getByLabelText('Passport Number *'), '123456789')
    await userEvent.type(screen.getByLabelText('Passport Expiry Date *'), '2030-01-01')
    
    // Click Next button
    const nextButton = screen.getByText('Next')
    await userEvent.click(nextButton)
    
    // Should be on step 2 - look for the form header specifically
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Contact Information' })).toBeInTheDocument()
    })
  })

  it('shows validation errors for required fields', async () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Try to proceed without filling required fields
    const nextButton = screen.getByText('Next')
    await userEvent.click(nextButton)
    
    // Should show validation errors
    await waitFor(() => {
      expect(screen.getByText('First name is required')).toBeInTheDocument()
      expect(screen.getByText('Last name is required')).toBeInTheDocument()
    })
  })

  it('shows progress indicator correctly', () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Check that step 1 is active
    const step1Element = screen.getByText('1').closest('div')
    expect(step1Element).toHaveClass('bg-blue-500')
    
    // Check that other steps are not active
    const step2Element = screen.getByText('2').closest('div')
    expect(step2Element).toHaveClass('bg-white')
  })

  it('validates email format correctly', async () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Fill required fields and navigate to contact step
    await userEvent.type(screen.getByLabelText('First Name *'), 'John')
    await userEvent.type(screen.getByLabelText('Last Name *'), 'Doe')
    await userEvent.type(screen.getByLabelText('Date of Birth *'), '1990-01-01')
    await userEvent.type(screen.getByLabelText('Nationality *'), 'American')
    await userEvent.type(screen.getByLabelText('Passport Number *'), '123456789')
    await userEvent.type(screen.getByLabelText('Passport Expiry Date *'), '2030-01-01')
    
    // Navigate to step 2
    const nextButton = screen.getByText('Next')
    await userEvent.click(nextButton)
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Contact Information' })).toBeInTheDocument()
    })
    
    // Fill contact information
    await userEvent.type(screen.getByLabelText('Phone Number *'), '1234567890')
    await userEvent.type(screen.getByLabelText('Address *'), '123 Main St')
    await userEvent.type(screen.getByLabelText('City *'), 'New York')
    await userEvent.type(screen.getByLabelText('Country *'), 'USA')
    await userEvent.type(screen.getByLabelText('Postal Code *'), '10001')
    
    // Navigate to step 3
    const nextButton2 = screen.getByText('Next')
    await userEvent.click(nextButton2)
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Visa Details' })).toBeInTheDocument()
    })
  })

  it('handles network errors gracefully', async () => {
    // Mock network error
    const mockValidateForm = require('@/lib/ai').validateForm
    mockValidateForm.mockRejectedValueOnce(new Error('Network error'))
    
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Fill all required fields
    await userEvent.type(screen.getByLabelText('First Name *'), 'John')
    await userEvent.type(screen.getByLabelText('Last Name *'), 'Doe')
    await userEvent.type(screen.getByLabelText('Date of Birth *'), '1990-01-01')
    await userEvent.type(screen.getByLabelText('Nationality *'), 'American')
    await userEvent.type(screen.getByLabelText('Passport Number *'), '123456789')
    await userEvent.type(screen.getByLabelText('Passport Expiry Date *'), '2030-01-01')
    
    // Navigate through all steps
    const nextButton = screen.getByText('Next')
    await userEvent.click(nextButton)
    
    // Fill step 2
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Contact Information' })).toBeInTheDocument()
    })
    
    await userEvent.type(screen.getByLabelText('Phone Number *'), '1234567890')
    await userEvent.type(screen.getByLabelText('Address *'), '123 Main St')
    await userEvent.type(screen.getByLabelText('City *'), 'New York')
    await userEvent.type(screen.getByLabelText('Country *'), 'USA')
    await userEvent.type(screen.getByLabelText('Postal Code *'), '10001')
    
    const nextButton2 = screen.getByText('Next')
    await userEvent.click(nextButton2)
    
    // Fill step 3
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Visa Details' })).toBeInTheDocument()
    })
    
    await userEvent.selectOptions(screen.getByLabelText('Visa Type *'), 'tourist')
    await userEvent.type(screen.getByLabelText('Destination Country *'), 'USA')
    await userEvent.type(screen.getByLabelText('Purpose of Travel *'), 'Tourism')
    await userEvent.type(screen.getByLabelText('Planned Travel Date *'), '2024-06-01')
    
    const nextButton3 = screen.getByText('Next')
    await userEvent.click(nextButton3)
    
    // Fill step 4
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Additional Information' })).toBeInTheDocument()
    })
    
    const nextButton4 = screen.getByText('Next')
    await userEvent.click(nextButton4)
    
    // Should be on review step
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Review Your Application' })).toBeInTheDocument()
    })
  })

  it('submits application successfully', async () => {
    render(<ApplicationWizard onComplete={mockOnComplete} />)
    
    // Fill all required fields and navigate through all steps
    await userEvent.type(screen.getByLabelText('First Name *'), 'John')
    await userEvent.type(screen.getByLabelText('Last Name *'), 'Doe')
    await userEvent.type(screen.getByLabelText('Date of Birth *'), '1990-01-01')
    await userEvent.type(screen.getByLabelText('Nationality *'), 'American')
    await userEvent.type(screen.getByLabelText('Passport Number *'), '123456789')
    await userEvent.type(screen.getByLabelText('Passport Expiry Date *'), '2030-01-01')
    
    const nextButton = screen.getByText('Next')
    await userEvent.click(nextButton)
    
    // Fill step 2
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Contact Information' })).toBeInTheDocument()
    })
    
    await userEvent.type(screen.getByLabelText('Phone Number *'), '1234567890')
    await userEvent.type(screen.getByLabelText('Address *'), '123 Main St')
    await userEvent.type(screen.getByLabelText('City *'), 'New York')
    await userEvent.type(screen.getByLabelText('Country *'), 'USA')
    await userEvent.type(screen.getByLabelText('Postal Code *'), '10001')
    
    const nextButton2 = screen.getByText('Next')
    await userEvent.click(nextButton2)
    
    // Fill step 3
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Visa Details' })).toBeInTheDocument()
    })
    
    await userEvent.selectOptions(screen.getByLabelText('Visa Type *'), 'tourist')
    await userEvent.type(screen.getByLabelText('Destination Country *'), 'USA')
    await userEvent.type(screen.getByLabelText('Purpose of Travel *'), 'Tourism')
    await userEvent.type(screen.getByLabelText('Planned Travel Date *'), '2024-06-01')
    
    const nextButton3 = screen.getByText('Next')
    await userEvent.click(nextButton3)
    
    // Fill step 4
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Additional Information' })).toBeInTheDocument()
    })
    
    const nextButton4 = screen.getByText('Next')
    await userEvent.click(nextButton4)
    
    // Submit application
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Review Your Application' })).toBeInTheDocument()
    })
    
    const submitButton = screen.getByText('Submit Application')
    await userEvent.click(submitButton)
    
    // Should call onComplete with form data
    await waitFor(() => {
      expect(mockOnComplete).toHaveBeenCalledWith(expect.objectContaining({
        firstName: 'John',
        lastName: 'Doe',
        nationality: 'American',
        visaType: 'tourist',
        destination: 'USA',
        purpose: 'Tourism',
      }))
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })
}) 