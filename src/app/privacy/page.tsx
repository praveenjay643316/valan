'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image src="/logo.svg" alt="Valan Travels" className="h-10 w-auto" width={120} height={40} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/services" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Services</Link>
              <Link href="/fleet" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Fleet</Link>
              <Link href="/packages" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Packages</Link>
              <Link href="/destinations" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Destinations</Link>
              <Link href="/about" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Contact</Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link 
                href="/booking"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-3">
                <Link href="/services" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Services</Link>
                <Link href="/fleet" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Fleet</Link>
                <Link href="/packages" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Packages</Link>
                <Link href="/destinations" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Destinations</Link>
                <Link href="/about" className="text-gray-700 hover:text-indigo-600 font-medium py-2">About</Link>
                <Link href="/contact" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Contact</Link>
                <Link 
                  href="/booking"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 text-center"
                >
                  Book Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl opacity-90">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-8">
            Last updated: December 2024
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information We Collect</h2>
            <h3 className="text-xl font-medium text-gray-800 mb-3">Personal Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Name, email address, and phone number</li>
              <li>Pickup and drop-off locations</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Travel preferences and special requirements</li>
            </ul>
            
            <h3 className="text-xl font-medium text-gray-800 mb-3">Usage Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Website usage data and analytics</li>
              <li>Device information and IP address</li>
              <li>Booking history and service preferences</li>
              <li>Communication records with our support team</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Process and manage your bookings and reservations</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Send booking confirmations and service updates</li>
              <li>Improve our services and website functionality</li>
              <li>Comply with legal obligations and safety requirements</li>
              <li>Send promotional offers (with your consent)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Information Sharing</h2>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>With our drivers and service providers to fulfill your booking</li>
              <li>With payment processors to handle transactions securely</li>
              <li>When required by law or to protect our legal rights</li>
              <li>With your explicit consent for specific purposes</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement appropriate security measures to protect your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>SSL encryption for all data transmission</li>
              <li>Secure servers and regular security updates</li>
              <li>Limited access to personal information on a need-to-know basis</li>
              <li>Regular security audits and monitoring</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Cookies and Tracking</h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar technologies to enhance your experience:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Essential cookies for website functionality</li>
              <li>Analytics cookies to understand website usage</li>
              <li>Preference cookies to remember your settings</li>
              <li>Marketing cookies (with your consent) for personalized content</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Your Rights</h2>
            <p className="text-gray-700 mb-4">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Access and review your personal information</li>
              <li>Correct or update inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability and transfer rights</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Data Retention</h2>
            <p className="text-gray-700">
              We retain your personal information only as long as necessary to provide our services and comply with legal obligations. Booking records are typically retained for 7 years for tax and legal purposes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Third-Party Services</h2>
            <p className="text-gray-700">
              Our website may contain links to third-party services. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this privacy policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the "Last updated" date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact Us</h2>
            <p className="text-gray-700">
              If you have any questions about this privacy policy or our data practices, please contact us:
            </p>
            <div className="mt-4 text-gray-700">
              <p>Email: privacy@valantravels.in</p>
              <p>Phone: +91 98765 43210</p>
              <p>Address: Chennai, Tamil Nadu, India</p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}