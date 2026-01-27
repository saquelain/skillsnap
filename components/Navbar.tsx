'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Download } from 'lucide-react';

interface NavbarProps {
  activePage?: 'home' | 'students' | 'parents' | 'courses';
  showEnrollButton?: boolean;
  showExpertButton?: boolean;
  ctaText?: string;
  ctaHref?: string;
  // New props for special pages
  customCta?: {
    type: 'download' | 'link';
    text: string;
    href: string;
    downloadFilename?: string;
  };
  showMobileMenu?: boolean;
}

export default function Navbar({ 
  activePage = 'home', 
  showEnrollButton = true,
  showExpertButton = true,
  ctaText = 'Enroll Now',
  ctaHref = '/admission',
  customCta,
  showMobileMenu = true
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image 
            src="/skillsnaplogotransparent.png" 
            alt="SkillSnap Logo" 
            width={200}
            height={100}
            className="h-[100px] sm:h-[120px] md:h-[150px] w-auto object-contain mt-4"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-blue-900">
          <Link 
            href="/students" 
            className={`hover:text-orange-600 transition-colors ${
              activePage === 'students' ? 'text-orange-600 font-bold' : ''
            }`}
          >
            Student's Corner
          </Link>
          <Link 
            href="/parents" 
            className={`hover:text-orange-600 transition-colors ${
              activePage === 'parents' ? 'text-orange-600 font-bold' : ''
            }`}
          >
            Parent's Corner
          </Link>
          <Link 
            href="/courses" 
            className={`hover:text-orange-600 transition-colors ${
              activePage === 'courses' ? 'text-orange-600 font-bold' : ''
            }`}
          >
            Our Courses
          </Link>
          <Link href="/#contact-form" className="hover:text-orange-600 transition-colors">
            Contact Us
          </Link>
        </div>

        {/* Desktop CTAs */}
        {customCta ? (
          // Custom CTA (for legal pages, payment success, etc.)
          customCta.type === 'download' ? (
            <a 
              href={customCta.href}
              download={customCta.downloadFilename}
              className="bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition-all hover:scale-105 shadow-lg shadow-blue-200 flex items-center gap-2"
            >
              <Download size={18} />
              <span className="hidden sm:inline">{customCta.text}</span>
            </a>
          ) : (
            <Link 
              href={customCta.href}
              className="bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition-all hover:scale-105 shadow-lg shadow-blue-200"
            >
              {customCta.text}
            </Link>
          )
        ) : (
          // Default CTAs
          <div className="hidden lg:flex items-center gap-3">
            {showEnrollButton && (
              <Link 
                href={ctaHref}
                className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-xl transition-all hover:scale-105 shadow-lg shadow-orange-200"
              >
                {ctaText}
              </Link>
            )}
            {showExpertButton && (
              <Link 
                href="/#contact-form"
                className="bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition-all hover:scale-105 shadow-lg shadow-blue-200"
              >
                Talk to an Expert
              </Link>
            )}
          </div>
        )}

        {/* Mobile Menu Button */}
        {showMobileMenu && (
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-blue-950"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-3">
                <Link 
                  href="/students" 
                  className="block py-2 text-blue-900 hover:text-orange-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Student's Corner
                </Link>
                <Link 
                  href="/parents" 
                  className="block py-2 text-blue-900 hover:text-orange-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Parent's Corner
                </Link>
                <Link 
                  href="/courses" 
                  className="block py-2 text-blue-900 hover:text-orange-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Our Courses
                </Link>
                <Link 
                  href="/#contact-form" 
                  className="block py-2 text-blue-900 hover:text-orange-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
                
                {customCta ? (
                  <div className="pt-3">
                    {customCta.type === 'download' ? (
                      <a 
                        href={customCta.href}
                        download={customCta.downloadFilename}
                        className="block text-center bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold flex items-center justify-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Download size={18} />
                        {customCta.text}
                      </a>
                    ) : (
                      <Link 
                        href={customCta.href}
                        className="block text-center bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {customCta.text}
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="pt-3 space-y-2">
                    {showEnrollButton && (
                      <Link 
                        href={ctaHref}
                        className="block text-center bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-2.5 rounded-full font-semibold"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {ctaText}
                      </Link>
                    )}
                    {showExpertButton && (
                      <Link 
                        href="/#contact-form"
                        className="block text-center bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Talk to an Expert
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </nav>
  );
}