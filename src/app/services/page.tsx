'use client';

import { motion } from 'framer-motion';
import { Car, Shield, Clock, Users, MapPin, Star, CheckCircle, ArrowRight, Phone, Mail, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import Footer from '@/components/Footer';

const services = [
  {
    id: 'airport-transfers',
    title: 'Airport Transfers',
    description: 'Reliable and comfortable airport pickup and drop services with professional drivers.',
    icon: <MapPin className="w-8 h-8" />,
    features: ['24/7 Availability', 'Flight Tracking', 'Meet & Greet Service', 'Fixed Pricing'],
    image: '/images/services/valan-airport-transfer-service-chennai.jpg'
  },
  {
    id: 'city-tours',
    title: 'City Tours',
    description: 'Explore the city with our guided tours and comfortable vehicles.',
    icon: <Car className="w-8 h-8" />,
    features: ['Local Guide', 'Flexible Itinerary', 'Multiple Stops', 'Photo Opportunities'],
    image: '/images/services/valan-city-tours-chennai-temple.jpg'
  },
  {
    id: 'corporate-travel',
    title: 'Corporate Travel',
    description: 'Professional transportation solutions for business meetings and events.',
    icon: <Users className="w-8 h-8" />,
    features: ['Executive Vehicles', 'Punctual Service', 'Billing Support', 'Account Management'],
    image: '/images/services/valan-corporate-travel-business-trips.jpg'
  },
  {
    id: 'outstation-trips',
    title: 'Outstation Trips',
    description: 'Long-distance travel with comfortable vehicles and experienced drivers.',
    icon: <Shield className="w-8 h-8" />,
    features: ['Multi-day Trips', 'Accommodation Booking', 'Route Planning', 'Emergency Support'],
    image: '/images/services/valan-outstation-trips-long-distance-travel.jpg'
  }
];

const whyChooseUs = [
  { icon: <Shield className="w-6 h-6" />, title: 'Safety First', description: 'All vehicles undergo regular maintenance and safety checks' },
  { icon: <Clock className="w-6 h-6" />, title: 'On-Time Service', description: 'Punctual pickups and reliable service guaranteed' },
  { icon: <Star className="w-6 h-6" />, title: 'Professional Drivers', description: 'Experienced, licensed, and courteous drivers' },
  { icon: <Users className="w-6 h-6" />, title: '24/7 Support', description: 'Round-the-clock customer support for your convenience' }
];

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Modern Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image src="/logo.svg" alt="Valan Travels" className="h-10 w-auto" width={120} height={40} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/services" className="text-indigo-600 font-medium transition-colors">Services</Link>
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
                <Link href="/services" className="text-indigo-600 font-medium py-2">Services</Link>
                <Link href="/fleet" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Fleet</Link>
                <Link href="/packages" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Packages</Link>
                <Link href="/destinations" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Destinations</Link>
                <Link href="/about" className="text-gray-700 hover:text-indigo-600 font-medium py-2">About</Link>
                <Link href="/contact" className="text-gray-700 hover:text-indigo-600 font-medium py-2">Contact</Link>
                <Link href="/booking" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium text-center mt-4">Book Now</Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Our Premium Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto"
          >
            Experience world-class transportation services tailored to your needs
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100"
              >
                {/* Service Image */}
                <div className="relative h-64 w-full">
                  <Image
                    src={service.image}
                    alt={`${service.title} - Valan Travels Chennai`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link 
                    href="/booking"
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors"
                  >
                    Book This Service
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Valan?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re committed to providing exceptional service and ensuring your journey is comfortable and safe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-lg text-gray-600">
                Ready to book our services? Contact us for personalized assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Customer Support</h3>
                    <p className="text-gray-600">7538833550</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
                    <p className="text-gray-600">support@valantravels.in</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Form */}
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Inquiry</h3>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <textarea
                      rows={4}
                      placeholder="Your Message"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}