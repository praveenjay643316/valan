'use client';

import { motion } from 'framer-motion';
import { Users, Luggage, Fuel, Shield, Star, CheckCircle, ArrowRight, Phone, Mail, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import Footer from '@/components/Footer';

const fleetData = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    category: 'Sedan',
    image: '/images/fleet/swift-dzire-real.svg',
    capacity: '4+1',
    luggage: '2 Bags',
    fuelType: 'Petrol/CNG',
    features: ['AC', 'Music System', 'GPS Tracking', 'Clean Interior'],
    description: 'Perfect for city rides and short outstation trips with excellent fuel efficiency.',
    specifications: {
      engine: '1.2L Petrol',
      transmission: 'Manual/Automatic',
      mileage: '22 km/l',
      safety: '4 Star NCAP'
    }
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    category: 'SUV',
    image: '/images/fleet/ertiga-real.svg',
    capacity: '6+1',
    luggage: '4 Bags',
    fuelType: 'Petrol/CNG',
    features: ['Spacious Interior', 'Captain Seats', 'Dual AC', 'Premium Sound'],
    description: 'Ideal for family trips and group travel with spacious seating and comfort.',
    specifications: {
      engine: '1.5L Petrol',
      transmission: 'Manual/Automatic',
      mileage: '19 km/l',
      safety: '4 Star NCAP'
    }
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'Premium MPV',
    image: '/images/fleet/innova-crysta-real.svg',
    capacity: '7+1',
    luggage: '5 Bags',
    fuelType: 'Diesel',
    features: ['Premium Interior', 'Captain Seats', 'Dual Zone AC', 'Entertainment System'],
    description: 'Premium comfort for long journeys with superior build quality and reliability.',
    specifications: {
      engine: '2.4L Diesel',
      transmission: 'Manual/Automatic',
      mileage: '15 km/l',
      safety: '5 Star NCAP'
    }
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    category: 'Mini Bus',
    image: '/images/fleet/tempo-traveller.svg',
    capacity: '12+1',
    luggage: '8 Bags',
    fuelType: 'Diesel',
    features: ['Push Back Seats', 'Ample Legroom', 'Luggage Carrier', 'First Aid Kit'],
    description: 'Perfect for group outings and corporate travel with maximum comfort.',
    specifications: {
      engine: '2.6L Diesel',
      transmission: 'Manual',
      mileage: '12 km/l',
      safety: 'Commercial Grade'
    }
  }
];

const whyChooseFleet = [
  { icon: <Shield className="w-5 h-5" />, title: 'Well Maintained', description: 'Regular servicing and quality checks' },
  { icon: <Star className="w-5 h-5" />, title: 'Premium Comfort', description: 'Clean interiors and modern amenities' },
  { icon: <CheckCircle className="w-5 h-5" />, title: 'Safety First', description: 'All safety features and insurance' },
  { icon: <Users className="w-5 h-5" />, title: 'Professional Drivers', description: 'Experienced and courteous chauffeurs' }
];

export default function FleetPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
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
                <Link href="/booking" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium text-center mt-4">Book Now</Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Our Premium Fleet
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto"
          >
            Choose from our well-maintained vehicles for a comfortable and safe journey
          </motion.p>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fleetData.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{vehicle.name}</h3>
                    <span className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {vehicle.category}
                    </span>
                  </div>
                  <div className="w-24 h-16 relative">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{vehicle.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Users className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                    <div className="text-sm font-medium text-gray-900">{vehicle.capacity}</div>
                    <div className="text-xs text-gray-500">Seating</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Luggage className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                    <div className="text-sm font-medium text-gray-900">{vehicle.luggage}</div>
                    <div className="text-xs text-gray-500">Luggage</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Fuel className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                    <div className="text-sm font-medium text-gray-900">{vehicle.fuelType}</div>
                    <div className="text-xs text-gray-500">Fuel</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {vehicle.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Specifications</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500">Engine:</span>
                      <span className="ml-2 text-gray-900 font-medium text-sm">{vehicle.specifications.engine}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Mileage:</span>
                      <span className="ml-2 text-gray-900 font-medium text-sm">{vehicle.specifications.mileage}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Transmission:</span>
                      <span className="ml-2 text-gray-900 font-medium text-sm">{vehicle.specifications.transmission}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Safety:</span>
                      <span className="ml-2 text-gray-900 font-medium text-sm">{vehicle.specifications.safety}</span>
                    </div>
                  </div>
                </div>

                <Link 
                  href="/"
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Book This Vehicle
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Fleet */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Fleet?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every vehicle in our fleet is carefully selected and maintained to ensure your comfort and safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseFleet.map((item, index) => (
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

      {/* CTA Section - Replace with Contact Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600">Get in touch for bookings and inquiries</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                  <p className="text-gray-600">7538833550</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600">support@valantravels.in</p>
                </div>
              </div>
            </div>
            
            {/* Quick Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Inquiry</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}