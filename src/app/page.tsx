'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  Shield, 
  Users, 
  Car,
  Menu,
  X,
  CheckCircle,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Award,
  Heart,
  Zap,
  Globe,
  Search,
  Calendar,
  Navigation
} from 'lucide-react';
import AdvancedBookingWidget from '@/components/AdvancedBookingWidget';
import Footer from '@/components/Footer';

export default function Home() {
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

      {/* Hero Section - Centered Design */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Award className="w-4 h-4 mr-2" />
              India's Most Trusted Travel Partner
            </motion.div>
            
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Premium Travel Experience
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Redefined
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Experience luxury mobility with professional chauffeurs, premium vehicles, and seamless service across India.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                href="/booking"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Start Your Journey
              </Link>
              <Link
                href="/about"
                className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-xl text-lg font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
              >
                Learn More
              </Link>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              {[
                { number: "1M+", label: "Happy Travelers" },
                { number: "500+", label: "Cities Connected" },
                { number: "99.9%", label: "Reliability Score" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Widget Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdvancedBookingWidget />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Premium Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive travel solutions designed for your comfort and convenience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Car,
                title: "Airport Transfers",
                description: "Reliable pickup and drop services to all major airports",
                color: "from-blue-500 to-blue-600"
              },
              {
                icon: Users,
                title: "Corporate Travel",
                description: "Professional transportation for business meetings and events",
                color: "from-green-500 to-green-600"
              },
              {
                icon: Globe,
                title: "Outstation Trips",
                description: "Comfortable long-distance travel to any destination",
                color: "from-purple-500 to-purple-600"
              },
              {
                icon: Shield,
                title: "24/7 Support",
                description: "Round-the-clock customer service and emergency assistance",
                color: "from-orange-500 to-orange-600"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-4`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Premium Fleet</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our diverse range of luxury vehicles for every occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Luxury Sedans",
                description: "Premium comfort for business and leisure travel",
                features: ["4-5 Seater", "AC", "Professional Driver"],
                price: "From ₹15/km"
              },
              {
                name: "SUVs & MUVs",
                description: "Spacious vehicles perfect for family trips",
                features: ["6-8 Seater", "Extra Luggage", "Entertainment"],
                price: "From ₹18/km"
              },
              {
                name: "Tempo Traveller",
                description: "Ideal for group travel and corporate events",
                features: ["12-17 Seater", "Group Travel", "Tour Packages"],
                price: "From ₹22/km"
              }
            ].map((vehicle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{vehicle.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{vehicle.description}</p>
                <ul className="space-y-2 mb-4">
                  {vehicle.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="text-lg font-semibold text-indigo-600">{vehicle.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Popular Temple Destinations</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore Tamil Nadu's sacred temples and spiritual destinations with our premium travel services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                city: "Chennai to Madurai Meenakshi Amman Temple",
                distance: "462 KM",
                duration: "7 Hours",
                highlights: "Meenakshi Amman Temple, Thirumalai Nayakkar Palace",
                image: "/images/destinations/chennai-to-madurai-meenakshi-amman-temple.jpg"
              },
              {
                city: "Chennai to Kumbakonam and Thanjavur Temple",
                distance: "350 KM",
                duration: "6 Hours",
                highlights: "Brihadeeswarar Temple, Sarangapani Temple",
                image: "/images/destinations/chennai-to-kumbakonam-thanjavur-temple.jpg"
              },
              {
                city: "Chennai to Tirupati Temple, Andhra Pradesh",
                distance: "150 KM", 
                duration: "3 Hours",
                highlights: "Tirumala Venkateswara Temple, Sacred Hills",
                image: "/images/destinations/chennai-to-tirupati-temple-andhra-pradesh.jpg"
              },
              {
                city: "Chennai to Kanchipuram, Golden City Of Temple",
                distance: "75 KM",
                duration: "2 Hours", 
                highlights: "Ekambareswarar Temple, Kailasanathar Temple",
                image: "/images/destinations/chennai-to-kanchipuram-golden-city-temples.jpg"
              },
              {
                city: "Chennai to Trichy, Srirangam Temple",
                distance: "320 KM",
                duration: "5.5 Hours",
                highlights: "Srirangam Temple, Rock Fort Temple",
                image: "/images/destinations/chennai-to-trichy-srirangam-temple.jpg"
              },
              {
                city: "Chennai to Rameswaram, Sri Ramar Temple",
                distance: "565 KM",
                duration: "9 Hours",
                highlights: "Ramanathaswamy Temple, Pamban Bridge",
                image: "/images/destinations/chennai-to-rameswaram-sri-ramar-temple.jpg"
              }
            ].map((destination, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-48 bg-gradient-to-br from-indigo-50 to-purple-50">
                  <Image
                    src={destination.image}
                    alt={destination.city}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{destination.city}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex justify-between">
                      <span>Distance:</span>
                      <span className="font-medium">{destination.distance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{destination.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Highlights:</span>
                      <span className="font-medium">{destination.highlights}</span>
                    </div>
                  </div>
                  <Link
                    href="/booking"
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                  >
                    Plan Journey
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Experience Premium Travel?
            </h2>
            <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
              Book your next journey with us and discover the difference of traveling in comfort and style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/booking"
                className="bg-white text-indigo-600 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all duration-200"
              >
                Start Your Journey
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-lg text-gray-600">
                Have questions? We're here to help you plan your perfect journey.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Customer Support</h3>
                    <p className="text-gray-600">7538833550</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
                    <p className="text-gray-600">support@valantravels.in</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Head Office</h3>
                    <p className="text-gray-600">NO:-216,39th, Street,SHANKAR NAGAR,</p>
                    <p className="text-gray-600">PAMMAL,CHENNAI-600075</p>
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
