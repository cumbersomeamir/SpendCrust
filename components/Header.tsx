'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A2540] backdrop-blur-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-white text-2xl md:text-3xl font-bold">SpendCrust</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/products" className="text-white hover:text-yellow-400 transition-colors">
              Products
            </Link>
            <Link href="/solutions" className="text-white hover:text-yellow-400 transition-colors">
              Solutions
            </Link>
            <Link href="/customers" className="text-white hover:text-yellow-400 transition-colors">
              Customers
            </Link>
            <Link href="/resources" className="text-white hover:text-yellow-400 transition-colors">
              Resources
            </Link>
            <Link href="/pricing" className="text-white hover:text-yellow-400 transition-colors">
              Pricing
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/signin"
              className="text-white px-4 py-2 rounded-lg bg-[#1a3a52] hover:bg-[#254a6a] transition-colors text-sm md:text-base"
            >
              Sign in
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white p-2 rounded-lg bg-[#1a3a52] hover:bg-[#254a6a] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#1a3a52]">
            <div className="flex flex-col space-y-4">
              <Link
                href="/products"
                className="text-white hover:text-yellow-400 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/solutions"
                className="text-white hover:text-yellow-400 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Solutions
              </Link>
              <Link
                href="/customers"
                className="text-white hover:text-yellow-400 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Customers
              </Link>
              <Link
                href="/resources"
                className="text-white hover:text-yellow-400 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <Link
                href="/pricing"
                className="text-white hover:text-yellow-400 transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/demo"
                className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold text-center hover:bg-yellow-500 transition-colors mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                See a demo
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

