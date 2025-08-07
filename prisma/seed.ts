import { PrismaClient, UserRole } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@visafiling.com' },
    update: {},
    create: {
      email: 'admin@visafiling.com',
      displayName: 'System Administrator',
      role: UserRole.ADMIN,
      isActive: true,
    },
  })

  // Create agent user
  const agentUser = await prisma.user.upsert({
    where: { email: 'agent@visafiling.com' },
    update: {},
    create: {
      email: 'agent@visafiling.com',
      displayName: 'Visa Agent',
      role: UserRole.AGENT,
      isActive: true,
    },
  })

  // Create applicant user
  const applicantUser = await prisma.user.upsert({
    where: { email: 'b.antoine.se@gmail.com' },
    update: {},
    create: {
      email: 'b.antoine.se@gmail.com',
      displayName: 'Antoine Bernard',
      role: UserRole.APPLICANT,
      isActive: true,
    },
  })

  // Create visa types
  const visaTypes = [
    {
      name: 'Tourist Visa',
      description: 'Short-term visa for tourism and leisure travel',
      baseCost: 150.00,
      processingTime: 5,
      requiredDocuments: ['passport', 'photo', 'bank_statement', 'travel_itinerary'],
    },
    {
      name: 'Business Visa',
      description: 'Visa for business meetings, conferences, and work-related travel',
      baseCost: 200.00,
      processingTime: 7,
      requiredDocuments: ['passport', 'photo', 'business_invitation', 'company_letter', 'bank_statement'],
    },
    {
      name: 'Student Visa',
      description: 'Visa for educational purposes and academic studies',
      baseCost: 250.00,
      processingTime: 10,
      requiredDocuments: ['passport', 'photo', 'admission_letter', 'financial_documents', 'academic_records'],
    },
    {
      name: 'Work Visa',
      description: 'Long-term visa for employment and work purposes',
      baseCost: 350.00,
      processingTime: 15,
      requiredDocuments: ['passport', 'photo', 'job_offer', 'employment_contract', 'qualifications', 'criminal_record'],
    },
    {
      name: 'Family Visa',
      description: 'Visa for family reunification and visits',
      baseCost: 180.00,
      processingTime: 8,
      requiredDocuments: ['passport', 'photo', 'family_invitation', 'relationship_proof', 'financial_support'],
    },
  ]

  for (const visaType of visaTypes) {
    await prisma.visaType.upsert({
      where: { name: visaType.name },
      update: {},
      create: visaType,
    })
  }

  // Create sample applications
  const sampleApplications = [
    {
      applicationNumber: 'APP-2024-001',
      visaType: 'Tourist Visa',
      destination: 'United States',
      purpose: 'Tourism and sightseeing',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: new Date('1990-05-15'),
      nationality: 'Canadian',
      phone: '+1-555-0123',
      address: '123 Main Street',
      city: 'Toronto',
      country: 'Canada',
      postalCode: 'M5V 3A8',
      status: 'SUBMITTED' as const,
      priority: 'NORMAL',
      applicantId: applicantUser.id,
      assignedAgentId: agentUser.id,
    },
    {
      applicationNumber: 'APP-2024-002',
      visaType: 'Business Visa',
      destination: 'United Kingdom',
      purpose: 'Business meetings and conferences',
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: new Date('1985-08-22'),
      nationality: 'Australian',
      phone: '+61-2-9876-5432',
      address: '456 Business Ave',
      city: 'Sydney',
      country: 'Australia',
      postalCode: '2000',
      status: 'UNDER_REVIEW' as const,
      priority: 'HIGH',
      applicantId: applicantUser.id,
      assignedAgentId: agentUser.id,
    },
  ]

  for (const application of sampleApplications) {
    await prisma.application.upsert({
      where: { applicationNumber: application.applicationNumber },
      update: {},
      create: application,
    })
  }

  // Create system configurations
  const systemConfigs = [
    {
      key: 'platform_name',
      value: 'VisaFiling Platform',
      description: 'Name of the platform',
    },
    {
      key: 'support_email',
      value: 'support@visafiling.com',
      description: 'Support email address',
    },
    {
      key: 'max_file_size',
      value: '10485760', // 10MB in bytes
      description: 'Maximum file upload size in bytes',
    },
    {
      key: 'allowed_file_types',
      value: 'pdf,jpg,jpeg,png,doc,docx',
      description: 'Allowed file types for document uploads',
    },
    {
      key: 'application_fee',
      value: '50.00',
      description: 'Base application processing fee',
    },
  ]

  for (const config of systemConfigs) {
    await prisma.systemConfig.upsert({
      where: { key: config.key },
      update: {},
      create: config,
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log('👥 Created users:')
  console.log(`   Admin: ${adminUser.email}`)
  console.log(`   Agent: ${agentUser.email}`)
  console.log(`   Applicant: ${applicantUser.email}`)
  console.log('📋 Created visa types and sample applications')
  console.log('⚙️  Created system configurations')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 