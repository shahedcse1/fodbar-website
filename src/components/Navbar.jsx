import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { translations } from '../App';
// Uncomment the line below and add your logo to src/assets/logo.png
import logo from '../assets/logo.png';

const Navbar = ({ language, setLanguage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const t = translations[language];

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/services', label: t.nav.services },
    { path: '/menu', label: t.nav.menu },
    { path: '/team', label: t.nav.team },
    { path: '/contact', label: t.nav.contact }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50 border-b-2 border-[#4E008E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
             
           <img src={logo} alt="Fodbar Logo" className="h-16 w-auto" /> 
              
             
              
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-base font-medium transition-all duration-300 pb-1 ${
                  isActive(item.path)
                    ? 'text-[#4E008E] border-b-2 border-[#4E008E]'
                    : 'text-gray-700 hover:text-[#4E008E] hover:border-b-2 hover:border-[#9D4EDD]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Language Selector */}
            <div className="flex items-center space-x-2 ml-4 bg-[#E0AAFF] bg-opacity-30 rounded-full px-3 py-1 border border-[#4E008E]">
              <Globe className="w-4 h-4 text-[#4E008E]" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-[#4E008E] text-sm font-medium focus:outline-none cursor-pointer"
              >
                <option value="fi" className="text-gray-800">FI</option>
                <option value="en" className="text-gray-800">EN</option>
                <option value="sv" className="text-gray-800">SV</option>
              </select>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#4E008E] hover:text-[#7B2CBF] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#4E008E]">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-[#4E008E] bg-[#E0AAFF] bg-opacity-30'
                    : 'text-gray-700 hover:bg-[#E0AAFF] hover:bg-opacity-20 hover:text-[#4E008E]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-3 py-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#E0AAFF] bg-opacity-20 text-[#4E008E] border border-[#4E008E] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#4E008E]"
              >
                <option value="fi" className="text-gray-800">Suomi (FI)</option>
                <option value="en" className="text-gray-800">English (EN)</option>
                <option value="sv" className="text-gray-800">Svenska (SV)</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
