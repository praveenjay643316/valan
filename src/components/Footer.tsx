'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Instagram
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image src="/logo-white.svg" alt="Valan Travels" className="h-10 w-auto" width={120} height={40} />
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium travel experience with professional chauffeurs and luxury vehicles across India.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Link href="https://www.instagram.com/valantravels" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services" className="hover:text-white transition-colors">Airport Transfers</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Corporate Travel</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Outstation Trips</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Local Travel</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/fleet" className="hover:text-white transition-colors">Our Fleet</Link></li>
              <li><Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/booking" className="hover:text-white transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal & Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li className="flex items-center pt-2">
                <Phone className="w-4 h-4 mr-2" />
                7538833550
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                support@valantravels.in
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  NO:-216,39th, Street,SHANKAR NAGAR,<br />
                  PAMMAL,CHENNAI-600075
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 Valan Travels. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0">
            Built and designed by <a href="https://namedays.in" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300">Namedays</a>
          </p>
        </div>
      </div>
    </footer>
  );
}