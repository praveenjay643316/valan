'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin, Car } from 'lucide-react';

interface BookingFormData {
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  vehicleType: string;
  journeyType: 'one-way' | 'round-trip' | 'multi-city';
}

export default function BookingWidget() {
  const [formData, setFormData] = useState<BookingFormData>({
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    vehicleType: '',
    journeyType: 'one-way'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking data:', formData);
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-heading font-bold text-primary mb-4 sm:mb-6 text-center">
        Book Your Journey
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        {/* Journey Type Selection */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-light rounded-lg p-1 flex w-full max-w-md">
            {(['one-way', 'round-trip', 'multi-city'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, journeyType: type }))}
                className={`flex-1 px-2 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-all ${
                  formData.journeyType === type
                    ? 'bg-primary text-white shadow-md'
                    : 'text-primary hover:bg-white'
                }`}
              >
                {type === 'one-way' ? 'One Way' : type === 'round-trip' ? 'Round Trip' : 'Multi City'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Pickup Location */}
          <div className="relative sm:col-span-1 lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline w-4 h-4 mr-1" />
              Pickup Location
            </label>
            <input
              type="text"
              name="pickup"
              value={formData.pickup}
              onChange={handleInputChange}
              placeholder="Enter pickup location"
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
              required
            />
          </div>

          {/* Drop-off Location */}
          <div className="relative sm:col-span-1 lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline w-4 h-4 mr-1" />
              Drop-off Location
            </label>
            <input
              type="text"
              name="dropoff"
              value={formData.dropoff}
              onChange={handleInputChange}
              placeholder="Enter destination"
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
              required
            />
          </div>

          {/* Date */}
          <div className="relative sm:col-span-1 lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline w-4 h-4 mr-1" />
              Travel Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
              required
            />
          </div>

          {/* Time */}
          <div className="relative sm:col-span-1 lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Clock className="inline w-4 h-4 mr-1" />
              Travel Time
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleInputChange}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
              required
            />
          </div>
        </div>

        {/* Vehicle Type */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Car className="inline w-4 h-4 mr-1" />
            Vehicle Preference
          </label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleInputChange}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
            required
          >
            <option value="">Select Vehicle Type</option>
            <option value="swift-dzire">Swift Dzire (4 Seater)</option>
            <option value="ertiga">Ertiga (6-7 Seater)</option>
            <option value="xylo">Xylo (6-7 Seater)</option>
            <option value="innova-crysta">Innova Crysta (6-7 Seater Premium)</option>
          </select>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
          <button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
          >
            Book Now
          </button>
          <button
            type="button"
            className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
          >
            Get Quote
          </button>
        </div>
      </form>
    </div>
  );
}