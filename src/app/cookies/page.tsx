'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import Footer from '@/components/Footer';

export default function CookiesPage() {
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
          <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
          <p className="text-xl opacity-90">
            Learn about how we use cookies and similar technologies on our website.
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
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. What Are Cookies?</h2>
            <p className="text-gray-700 mb-4">
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Types of Cookies We Use</h2>
            
            <h3 className="text-xl font-medium text-gray-800 mb-3">Essential Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies are necessary for the website to function properly. They enable basic functions like page navigation, access to secure areas, and booking functionality.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Session management cookies</li>
              <li>Security cookies</li>
              <li>Load balancing cookies</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Performance Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies collect information about how visitors use our website, helping us improve its performance and user experience.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Google Analytics cookies</li>
              <li>Page load time measurement</li>
              <li>Error tracking cookies</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Functional Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies remember your preferences and choices to provide a more personalized experience.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Language preference cookies</li>
              <li>Location preference cookies</li>
              <li>User interface customization</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Marketing Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies are used to deliver relevant advertisements and track the effectiveness of our marketing campaigns.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Social media integration cookies</li>
              <li>Advertising network cookies</li>
              <li>Conversion tracking cookies</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Third-Party Cookies</h2>
            <p className="text-gray-700 mb-4">
              We may use third-party services that set their own cookies. These include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
              <li><strong>Google Maps:</strong> For location services and route planning</li>
              <li><strong>Payment Processors:</strong> For secure payment processing</li>
              <li><strong>Social Media Platforms:</strong> For social sharing functionality</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Cookie Duration</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Session Cookies</h3>
                <p className="text-gray-700">These are temporary cookies that are deleted when you close your browser.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Persistent Cookies</h3>
                <p className="text-gray-700">These cookies remain on your device for a set period or until you delete them manually.</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Managing Your Cookie Preferences</h2>
            <p className="text-gray-700 mb-4">
              You have several options to manage cookies:
            </p>
            
            <h3 className="text-xl font-medium text-gray-800 mb-3">Browser Settings</h3>
            <p className="text-gray-700 mb-4">
              Most browsers allow you to control cookies through their settings. You can:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Block all cookies</li>
              <li>Block third-party cookies only</li>
              <li>Delete existing cookies</li>
              <li>Set up notifications when cookies are being set</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Cookie Consent Banner</h3>
            <p className="text-gray-700 mb-4">
              When you first visit our website, you'll see a cookie consent banner where you can choose which types of cookies to accept.
            </p>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Opt-Out Links</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><a href="https://tools.google.com/dlpage/gaoptout" className="text-indigo-600 hover:text-indigo-800">Google Analytics Opt-out</a></li>
              <li><a href="https://www.facebook.com/help/568137493302217" className="text-indigo-600 hover:text-indigo-800">Facebook Cookie Settings</a></li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Impact of Disabling Cookies</h2>
            <p className="text-gray-700 mb-4">
              Disabling certain cookies may affect your experience on our website:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>You may need to re-enter information on each visit</li>
              <li>Some features may not work properly</li>
              <li>Personalized content may not be available</li>
              <li>Website performance may be reduced</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Updates to This Policy</h2>
            <p className="text-gray-700">
              We may update this cookie policy from time to time to reflect changes in our practices or for legal reasons. We will notify you of any significant changes by posting the updated policy on our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Contact Us</h2>
            <p className="text-gray-700">
              If you have any questions about our use of cookies, please contact us:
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