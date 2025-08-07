import Link from 'next/link'
import { 
  Heart, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  MapPin,
  ExternalLink
} from 'lucide-react'

export default function MarketingFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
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
                <span className="text-xl font-bold">Visa Platform</span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Streamlining visa applications with AI-powered features, secure document management, 
                and expert guidance for a seamless immigration experience.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="mailto:support@visaplatform.com" 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h3 className="text-sm font-semibold mb-4">Platform</h3>
              <ul className="space-y-3">
                <li>
                  <Link 
                    href="/sign-in" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/sign-up" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <a 
                    href="#features" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a 
                    href="#pricing" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a 
                    href="#testimonials" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-semibold mb-4">Support</h3>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="/support" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:support@visaplatform.com" 
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center gap-1"
                  >
                    Contact Us
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a 
                    href="tel:+15551234567" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    +1 (555) 123-4567
                  </a>
                </li>
                <li>
                  <span className="text-gray-300 text-sm flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    New York, NY
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-sm text-gray-400">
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
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
              <Link 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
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