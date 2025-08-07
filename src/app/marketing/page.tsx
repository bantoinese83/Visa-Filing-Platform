'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CheckCircle, 
  Shield, 
  Clock, 
  Users, 
  Zap, 
  Globe,
  ArrowRight,
  Star,
  FileText,
  MessageCircle,
  CreditCard,
  BarChart3
} from 'lucide-react'
import MarketingFooter from '@/components/marketing-footer'

const features = [
  {
    icon: FileText,
    title: 'Streamlined Applications',
    description: 'Complete your visa application with our intuitive step-by-step wizard. No more confusing forms or missing documents.',
    color: 'text-primary'
  },
  {
    icon: Shield,
    title: 'AI-Powered Verification',
    description: 'Our AI technology automatically verifies document quality and completeness, reducing errors and processing delays.',
    color: 'text-success'
  },
  {
    icon: Clock,
    title: 'Real-Time Tracking',
    description: 'Track your application status in real-time with detailed progress updates and estimated completion times.',
    color: 'text-info'
  },
  {
    icon: Users,
    title: 'Expert Agent Support',
    description: 'Get personalized assistance from experienced visa agents who guide you through every step of the process.',
    color: 'text-accent'
  },
  {
    icon: Zap,
    title: 'Smart Predictions',
    description: 'AI-powered insights predict application success rates and provide recommendations to improve your chances.',
    color: 'text-warning'
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Support for visa applications to countries worldwide with localized requirements and documentation.',
    color: 'text-secondary'
  }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Business Traveler',
    content: 'The platform made my visa application so much easier. The AI verification caught issues I would have missed, and the real-time tracking kept me informed throughout the process.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Student',
    content: 'As an international student, I was worried about the visa process. The expert agent support and clear documentation requirements made everything straightforward.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Family Visitor',
    content: 'The step-by-step wizard was incredibly helpful. I completed my application in half the time I expected, and the AI predictions were spot on.',
    rating: 5
  }
]

const pricingPlans = [
  {
    name: 'Basic',
    price: '$99',
    period: 'per application',
    features: [
      'Standard application processing',
      'Document upload and storage',
      'Basic status tracking',
      'Email support'
    ],
    popular: false
  },
  {
    name: 'Premium',
    price: '$199',
    period: 'per application',
    features: [
      'Everything in Basic',
      'AI-powered document verification',
      'Priority processing',
      'Expert agent support',
      'Real-time status updates',
      'Success rate predictions'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    features: [
      'Everything in Premium',
      'Bulk application processing',
      'Custom integrations',
      'Dedicated account manager',
      'Advanced analytics',
      'White-label options'
    ],
    popular: false
  }
]

export default function MarketingPage() {
  const [activeTab, setActiveTab] = useState('features')

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-warning fill-current' : 'text-muted-foreground/30'}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6" variant="secondary">
              🚀 Now Available
            </Badge>
            <h1 className="text-5xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">
              Streamline Your
              <span className="text-primary"> Visa Application</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience the future of visa applications with AI-powered verification, 
              real-time tracking, and expert support. Complete your application faster 
              and with greater confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-3">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-foreground mb-4 leading-tight">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Built with cutting-edge technology to make your visa application process 
              faster, more accurate, and less stressful.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <feature.icon className={`w-12 h-12 mx-auto mb-4 ${feature.color}`} />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-semibold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Applications Processed</div>
            </div>
            <div>
              <div className="text-4xl font-semibold text-success mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-semibold text-info mb-2">50%</div>
              <div className="text-muted-foreground">Faster Processing</div>
            </div>
            <div>
              <div className="text-4xl font-semibold text-accent mb-2">24/7</div>
              <div className="text-muted-foreground">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-foreground mb-4 leading-tight">
              What Our Users Say
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join thousands of satisfied users who have streamlined their visa applications.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 shadow-sm">
                <div className="flex mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-foreground mb-4 leading-tight">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Flexible pricing options to meet your needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`p-8 relative shadow-sm ${plan.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-semibold text-primary mb-1">
                    {plan.price}
                  </div>
                  <div className="text-muted-foreground">{plan.period}</div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className="w-full" 
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold text-white mb-4 leading-tight">
            Ready to Simplify Your Visa Application?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Join thousands of users who have already streamlined their visa application process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-primary">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  )
} 