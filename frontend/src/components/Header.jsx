import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">QuickScan</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/pregnancy-pass"
              className={`text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/pregnancy-pass') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              Pregnancy Pass
            </Link>
            <Link
              to="/vip-pass"
              className={`text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/vip-pass') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              VIP Pass
            </Link>
            <a href="tel:8008002205" className="flex items-center text-gray-700 hover:text-yellow-600 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              800 800 2205
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-yellow-600 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`block text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/pregnancy-pass"
              onClick={() => setIsMenuOpen(false)}
              className={`block text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/pregnancy-pass') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              Pregnancy Pass
            </Link>
            <Link
              to="/vip-pass"
              onClick={() => setIsMenuOpen(false)}
              className={`block text-gray-700 hover:text-yellow-600 transition-colors ${
                isActive('/vip-pass') ? 'text-yellow-600 font-semibold' : ''
              }`}
            >
              VIP Pass
            </Link>
            <a href="tel:8008002205" className="flex items-center text-gray-700 hover:text-yellow-600 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              800 800 2205
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;