'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star, ArrowRight, Car, Users, Calendar, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

const popularDestinations = [
  {
    id: 'chennai-madurai',
    name: 'Chennai to Madurai Meenakshi Amman Temple',
    distance: '462 KM',
    duration: '7 Hours',
    rating: 4.9,
    image: '/images/destinations/chennai-to-madurai-meenakshi-amman-temple.jpg',
    description: 'Visit the magnificent Meenakshi Amman Temple, one of the most sacred temples in Tamil Nadu with stunning architecture.',
    highlights: ['Meenakshi Amman Temple', 'Thirumalai Nayakkar Palace', 'Gandhi Memorial Museum', 'Alagar Kovil'],
    bestTime: 'Oct - Mar',
    category: 'Temple'
  },
  {
    id: 'chennai-kumbakonam-thanjavur',
    name: 'Chennai to Kumbakonam and Thanjavur Temple',
    distance: '350 KM',
    duration: '6 Hours',
    rating: 4.8,
    image: '/images/destinations/chennai-to-kumbakonam-thanjavur-temple.jpg',
    description: 'Explore the temple town of Kumbakonam and the grand Brihadeeswarar Temple in Thanjavur, UNESCO World Heritage Site.',
    highlights: ['Brihadeeswarar Temple', 'Sarangapani Temple', 'Airavatesvara Temple', 'Thanjavur Palace'],
    bestTime: 'Nov - Feb',
    category: 'Temple'
  },
  {
    id: 'chennai-tirupati',
    name: 'Chennai to Tirupati Temple, Andhra Pradesh',
    distance: '150 KM',
    duration: '3 Hours',
    rating: 4.9,
    image: '/images/destinations/chennai-to-tirupati-temple-andhra-pradesh.jpg',
    description: 'Journey to the sacred hills of Tirupati to visit Lord Venkateswara Temple, one of the richest temples in the world.',
    highlights: ['Tirumala Venkateswara Temple', 'Sacred Seven Hills', 'Sri Vari Museum', 'Chandragiri Fort'],
    bestTime: 'Sep - Mar',
    category: 'Temple'
  },
  {
    id: 'chennai-kanchipuram',
    name: 'Chennai to Kanchipuram, Golden City Of Temple',
    distance: '75 KM',
    duration: '2 Hours',
    rating: 4.7,
    image: '/images/destinations/chennai-to-kanchipuram-golden-city-temples.jpg',
    description: 'Visit the Golden City of Temples, known for its ancient temples and traditional silk sarees.',
    highlights: ['Ekambareswarar Temple', 'Kailasanathar Temple', 'Varadharaja Perumal Temple', 'Silk Weaving Centers'],
    bestTime: 'Oct - Mar',
    category: 'Temple'
  },
  {
    id: 'chennai-trichy',
    name: 'Chennai to Trichy, Srirangam Temple',
    distance: '320 KM',
    duration: '5.5 Hours',
    rating: 4.8,
    image: '/images/destinations/chennai-to-trichy-srirangam-temple.jpg',
    description: 'Explore the magnificent Srirangam Temple, the largest functioning Hindu temple complex in the world.',
    highlights: ['Srirangam Temple', 'Rock Fort Temple', 'Jambukeswarar Temple', 'Kallanai Dam'],
    bestTime: 'Nov - Feb',
    category: 'Temple'
  },
  {
    id: 'chennai-rameswaram',
    name: 'Chennai to Rameswaram, Sri Ramar Temple',
    distance: '565 KM',
    duration: '9 Hours',
    rating: 4.9,
    image: '/images/destinations/chennai-to-rameswaram-sri-ramar-temple.jpg',
    description: 'Visit the holy island of Rameswaram and the sacred Ramanathaswamy Temple, one of the Char Dham pilgrimage sites.',
    highlights: ['Ramanathaswamy Temple', 'Pamban Bridge', 'Dhanushkodi Beach', 'Abdul Kalam Memorial'],
    bestTime: 'Oct - Mar',
    category: 'Temple'
  }
];

const categories = [
  { name: 'All', count: 6, active: true },
  { name: 'Temple', count: 6, active: false }
];

const travelTips = [
  { icon: <Car className="w-6 h-6" />, title: 'Comfortable Journey', description: 'Well-maintained vehicles with experienced drivers' },
  { icon: <Users className="w-6 h-6" />, title: 'Group Friendly', description: 'Perfect for family trips and group outings' },
  { icon: <Calendar className="w-6 h-6" />, title: 'Flexible Booking', description: 'Easy booking with flexible cancellation policy' },
  { icon: <MapPin className="w-6 h-6" />, title: 'Local Expertise', description: 'Drivers with local knowledge and recommendations' }
];

export default function DestinationsPage() {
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
              <Link href="/services" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Services</Link>
              <Link href="/fleet" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Fleet</Link>
              <Link href="/packages" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Packages</Link>
              <Link href="/destinations" className="text-indigo-600 font-medium transition-colors">Destinations</Link>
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
                <Link href="/destinations" className="text-indigo-600 font-medium py-2">Destinations</Link>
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
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Popular Destinations
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto"
          >
            Discover amazing places with our comfortable and reliable travel services
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  category.active
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100"
              >
                <div className="relative h-48 bg-gradient-to-br from-indigo-50 to-purple-50">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-indigo-600">
                    {destination.category}
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-sm font-medium text-gray-900">{destination.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h3>
                  <p className="text-gray-600 mb-4">{destination.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      {destination.distance}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {destination.duration}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights</h4>
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.slice(0, 2).map((highlight, idx) => (
                        <span key={idx} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
                          {highlight}
                        </span>
                      ))}
                      {destination.highlights.length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{destination.highlights.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      Best Time: {destination.bestTime}
                    </div>
                    <Link 
                      href="/"
                      className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      Book Trip
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Travel With Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience hassle-free travel with our premium services and local expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {travelTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Book your next adventure with us and create unforgettable memories
          </p>
          <Link 
            href="/"
            className="inline-flex items-center bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-lg"
          >
            Plan Your Trip
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}