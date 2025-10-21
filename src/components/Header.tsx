import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/">
            <a className="hover:opacity-80 transition-opacity">
              <div className="flex items-center">
                <div className="h-12 w-auto overflow-hidden flex items-center -mt-px">
                  <img 
                    src="/img/logo.png" 
                    alt="Gober Consulting Logo" 
                    className="h-20 w-auto object-cover object-center"
                  />
                </div>
                <span className="text-gray-600 font-medium text-xl font-neon uppercase -ml-2" style={{fontSize: 'calc(1.25rem + 1px)'}}>CONSULTING</span>
              </div>
            </a>
          </Link>
          
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/">
              <a className="text-gray-600 hover:text-black-900 font-medium transition-colors">Home</a>
            </Link>
            <Link href="/services">
              <a className="text-gray-600 hover:text-black-900 font-medium transition-colors">Services</a>
            </Link>
            <Link href="/about">
              <a className="text-gray-600 hover:text-black-900 font-medium transition-colors">About</a>
            </Link>
            <Link href="/#contact">
              <a className="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium">
                Get Started
              </a>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-black-900">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 