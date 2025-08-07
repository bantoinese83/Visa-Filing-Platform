import Link from 'next/link'
import { 
  Heart, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone,
  MapPin,
  ExternalLink
} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">V</span>
                </div>
                <span className="text-xl font-bold text-gray-900">Visa Platform</span>
              </div>
              <p className="text-gray-600 mb-4 max-w-md">
                Streamlining visa applications with AI-powered features, secure document management, 
                and expert guidance for a seamless immigration experience.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="mailto:support@visaplatform.com" 
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Platform</h3>
              <ul className="space-y-3">
                <li>
                  <Link 
                    href="/dashboard" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard/applications" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    Applications
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard/documents" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    Documents
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard/ai-features" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    AI Features
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard/help" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    Help & Support
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link 
                    href="/dashboard/help" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <a 
                    href="mailto:support@visaplatform.com" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm flex items-center gap-1"
                  >
                    Contact Us
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a 
                    href="tel:+15551234567" 
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm flex items-center gap-1"
                  >
                    +1 (555) 123-4567
                  </a>
                </li>
                <li>
                  <span className="text-gray-600 text-sm flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    New York, NY
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>&copy; {currentYear} Visa Platform. All rights reserved.</span>
              <div className="flex items-center gap-1">
                <span>Made with</span>
                <Heart className="h-4 w-4 text-red-500" />
                <span>for travelers</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <Link 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cookie Policy
              </Link>
              <Link 
                href="#" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Security
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 