import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { locationData } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <span className="text-2xl font-bold text-white">QuickScan</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing precision diagnostic services with comfort and care. Experience ultrasound like never before.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-yellow-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/pregnancy-pass" className="text-sm hover:text-yellow-400 transition-colors">
                  Pregnancy Pass
                </Link>
              </li>
              <li>
                <Link to="/vip-pass" className="text-sm hover:text-yellow-400 transition-colors">
                  VIP Pass
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms-of-use" className="text-sm hover:text-yellow-400 transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm hover:text-yellow-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-sm hover:text-yellow-400 transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-sm hover:text-yellow-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/patient-consent" className="text-sm hover:text-yellow-400 transition-colors">
                  Patient Consent
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-yellow-400" />
                <span className="text-sm">
                  {locationData.address.line1}<br />
                  {locationData.address.line2}<br />
                  {locationData.address.line3}
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 text-yellow-400" />
                <a href={`tel:${locationData.contact.phone}`} className="text-sm hover:text-yellow-400 transition-colors">
                  {locationData.contact.phone}
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0 text-yellow-400" />
                <a href={`mailto:${locationData.contact.email}`} className="text-sm hover:text-yellow-400 transition-colors">
                  {locationData.contact.email}
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-yellow-400" />
                <span className="text-sm">
                  Mon - Sat: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} QuickScan Diagnostics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;