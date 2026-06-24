import React, { useState } from 'react';
import { Search, ChevronDown, Menu, X, Globe, User } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Navigation */}
          <div className="flex items-center space-x-6">
            {/* WorkSathi Logo */}
            <a href="#" className="flex-shrink-0 flex items-center space-x-2">
              <svg className="h-8 w-8 text-brand-green" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="currentColor" fillOpacity="0.15" />
                <path d="M9 11L12 19L16 13L20 19L23 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="8" r="1.5" fill="currentColor" />
              </svg>
              <span className="text-xl font-extrabold tracking-tight text-gray-900">
                work<span className="text-brand-green">sathi</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex space-x-6">
              <div className="relative group cursor-pointer py-5 flex items-center text-sm font-medium text-gray-700 hover:text-brand-green">
                <span>Find Talent</span>
                <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
                <div className="absolute top-16 left-0 w-48 bg-white border border-gray-200 shadow-lg rounded-md py-2 hidden group-hover:block transition-all">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Post a job & hire</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Project Catalog</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Talent Scout</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Enterprise Suite</a>
                </div>
              </div>

              <div className="relative group cursor-pointer py-5 flex items-center text-sm font-medium text-gray-700 hover:text-brand-green">
                <span>Find Work</span>
                <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
                <div className="absolute top-16 left-0 w-48 bg-white border border-gray-200 shadow-lg rounded-md py-2 hidden group-hover:block transition-all">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Ways to earn</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Find jobs</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Direct Contract</a>
                </div>
              </div>

              <div className="relative group cursor-pointer py-5 flex items-center text-sm font-medium text-gray-700 hover:text-brand-green">
                <span>Why Upwork</span>
                <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
                <div className="absolute top-16 left-0 w-48 bg-white border border-gray-200 shadow-lg rounded-md py-2 hidden group-hover:block transition-all">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Success stories</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Reviews</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Resources</a>
                </div>
              </div>

              <a href="#" className="py-5 text-sm font-medium text-gray-700 hover:text-brand-green">Enterprise</a>
              <a href="#" className="py-5 text-sm font-medium text-gray-700 hover:text-brand-green">Pricing</a>
            </nav>
          </div>

          {/* Search bar & Call to actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="relative w-64 xl:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for jobs or talent..."
                className="block w-full pl-9 pr-12 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green focus:bg-white transition-all"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <span className="text-xs text-gray-400 font-semibold border border-gray-200 rounded px-1.5 bg-white select-none">/</span>
              </div>
            </div>

            <a href="#" className="text-sm font-medium text-gray-700 hover:text-brand-green px-3 py-2 rounded-md">Log In</a>
            <a href="#" className="text-sm font-medium bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2 rounded-full shadow-sm transition-all duration-150">Sign Up</a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-brand-green px-2 py-1.5 rounded-md">Log In</a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-green hover:bg-gray-50 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 pt-2 pb-4 space-y-2 shadow-inner">
          <div className="relative w-full my-2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for jobs or talent..."
              className="block w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-full focus:outline-none"
            />
          </div>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Find Talent</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Find Work</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Why Upwork</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Enterprise</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Pricing</a>
          <div className="pt-4 border-t border-gray-200">
            <a href="#" className="block w-full text-center bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2.5 rounded-full font-medium shadow-sm transition-all duration-150">Sign Up</a>
          </div>
        </div>
      )}
    </header>
  );
}
