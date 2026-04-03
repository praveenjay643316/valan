'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  ArrowUpDown, 
  Navigation,
  Car,
  Route,
  Search
} from 'lucide-react';

interface Location {
  id: string;
  name: string;
  city: string;
  state: string;
  coordinates: [number, number];
}

const popularLocations: Location[] = [
  { id: '1', name: 'Chennai Airport', city: 'Chennai', state: 'Tamil Nadu', coordinates: [13.0827, 80.2707] },
  { id: '2', name: 'Bangalore Airport', city: 'Bangalore', state: 'Karnataka', coordinates: [13.1986, 77.7066] },
  { id: '3', name: 'Chennai Central', city: 'Chennai', state: 'Tamil Nadu', coordinates: [13.0836, 80.2785] },
  { id: '4', name: 'Bangalore City Centre', city: 'Bangalore', state: 'Karnataka', coordinates: [12.9716, 77.5946] },
  { id: '5', name: 'Coimbatore', city: 'Coimbatore', state: 'Tamil Nadu', coordinates: [11.0168, 76.9558] },
  { id: '6', name: 'Madurai', city: 'Madurai', state: 'Tamil Nadu', coordinates: [9.9252, 78.1198] },
  { id: '7', name: 'Mysore', city: 'Mysore', state: 'Karnataka', coordinates: [12.2958, 76.6394] },
  { id: '8', name: 'Pondicherry', city: 'Pondicherry', state: 'Puducherry', coordinates: [11.9416, 79.8083] },
];

const vehicleTypes = [
  { id: 'sedan', name: 'Sedan', icon: Car, capacity: '4 Seats', price: '₹12/km', image: '/images/fleet/swift-dzire-real.svg' },
  { id: 'suv', name: 'SUV', icon: Car, capacity: '7 Seats', price: '₹15/km', image: '/images/fleet/ertiga-real.svg' },
  { id: 'premium', name: 'Premium', icon: Car, capacity: '7 Seats', price: '₹18/km', image: '/images/fleet/innova-crysta-real.svg' },
];

const tripTypes = [
  { id: 'oneway', name: 'One Way', icon: Route, description: 'Single journey' },
  { id: 'roundtrip', name: 'Round Trip', icon: ArrowUpDown, description: 'Return journey' },
  { id: 'multicity', name: 'Multi City', icon: Navigation, description: 'Multiple stops' },
];

export default function AdvancedBookingWidget() {
  const [tripType, setTripType] = useState('oneway');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [vehicleType, setVehicleType] = useState('sedan');
  const [passengers, setPassengers] = useState(1);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState<Location[]>([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState<Location[]>([]);

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setPickupDate(today.toISOString().split('T')[0]);
    setReturnDate(tomorrow.toISOString().split('T')[0]);
    setPickupTime('09:00');
    setReturnTime('18:00');
  }, []);

  const handlePickupSearch = (value: string) => {
    setPickup(value);
    if (value.length > 2) {
      const filtered = popularLocations.filter(location =>
        location.name.toLowerCase().includes(value.toLowerCase()) ||
        location.city.toLowerCase().includes(value.toLowerCase())
      );
      setPickupSuggestions(filtered);
      setShowPickupSuggestions(true);
    } else {
      setShowPickupSuggestions(false);
    }
  };

  const handleDropoffSearch = (value: string) => {
    setDropoff(value);
    if (value.length > 2) {
      const filtered = popularLocations.filter(location =>
        location.name.toLowerCase().includes(value.toLowerCase()) ||
        location.city.toLowerCase().includes(value.toLowerCase())
      );
      setDropoffSuggestions(filtered);
      setShowDropoffSuggestions(true);
    } else {
      setShowDropoffSuggestions(false);
    }
  };

  const selectPickupLocation = (location: Location) => {
    setPickup(`${location.name}, ${location.city}`);
    setShowPickupSuggestions(false);
  };

  const selectDropoffLocation = (location: Location) => {
    setDropoff(`${location.name}, ${location.city}`);
    setShowDropoffSuggestions(false);
  };

  const swapLocations = () => {
    const temp = pickup;
    setPickup(dropoff);
    setDropoff(temp);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const bookingData = {
        pickup_location: pickup,
        dropoff_location: dropoff,
        pickup_date: pickupDate,
        pickup_time: pickupTime,
        return_date: tripType === 'roundtrip' ? returnDate : null,
        return_time: tripType === 'roundtrip' ? returnTime : null,
        vehicle_type: vehicleType,
        passengers: passengers,
        trip_type: tripType,
        customer_name: 'Guest User', // Default for now
        customer_phone: '', // Will be collected later
        customer_email: '', // Will be collected later
        status: 'pending'
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        await response.json();
        alert('Booking request submitted successfully! We will contact you soon.');
        // Reset form or redirect as needed
      } else {
        const error = await response.json();
        alert('Failed to submit booking: ' + error.message);
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('An error occurred while submitting your booking. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto"
    >
      {/* Trip Type Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Trip Type</h3>
        <div className="grid grid-cols-3 gap-4">
          {tripTypes.map((type) => (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setTripType(type.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                tripType === type.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <type.icon className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">{type.name}</div>
              <div className="text-sm opacity-75">{type.description}</div>
            </motion.button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {/* Pickup Location */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-2" />
              Pickup Location
            </label>
            <div className="relative">
              <input
                type="text"
                value={pickup}
                onChange={(e) => handlePickupSearch(e.target.value)}
                onFocus={() => setShowPickupSuggestions(true)}
                placeholder="Enter pickup location"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
            </div>
            
            <AnimatePresence>
              {showPickupSuggestions && pickupSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto"
                >
                  {pickupSuggestions.map((location) => (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => selectPickupLocation(location)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-800">{location.name}</div>
                      <div className="text-sm text-gray-500">{location.city}, {location.state}</div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Swap Button */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={swapLocations}
              className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-200"
            >
              <ArrowUpDown className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Dropoff Location */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Navigation className="w-4 h-4 inline mr-2" />
              Dropoff Location
            </label>
            <div className="relative">
              <input
                type="text"
                value={dropoff}
                onChange={(e) => handleDropoffSearch(e.target.value)}
                onFocus={() => setShowDropoffSuggestions(true)}
                placeholder="Enter dropoff location"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
            </div>
            
            <AnimatePresence>
              {showDropoffSuggestions && dropoffSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto"
                >
                  {dropoffSuggestions.map((location) => (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => selectDropoffLocation(location)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-800">{location.name}</div>
                      <div className="text-sm text-gray-500">{location.city}, {location.state}</div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Date and Time Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Pickup Date
            </label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Clock className="w-4 h-4 inline mr-2" />
              Pickup Time
            </label>
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {tripType === 'roundtrip' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Return Time
                </label>
                <input
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}
        </div>

        {/* Vehicle Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            <Car className="w-4 h-4 inline mr-2" />
            Select Vehicle
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {vehicleTypes.map((vehicle) => (
              <motion.button
                key={vehicle.id}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setVehicleType(vehicle.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  vehicleType === vehicle.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Image src={vehicle.image} alt={vehicle.name} className="w-full h-20 object-contain mb-3" width={120} height={80} />
                <div className="font-medium text-gray-800">{vehicle.name}</div>
                <div className="text-sm text-gray-500">{vehicle.capacity}</div>
                <div className="text-sm font-medium text-blue-600">{vehicle.price}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Passengers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="w-4 h-4 inline mr-2" />
              Passengers
            </label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-8 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
        >
          Search Available Rides
        </motion.button>
      </form>
    </motion.div>
  );
}