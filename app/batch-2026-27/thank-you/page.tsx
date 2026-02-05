'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  CheckCircle, 
  Phone, 
  MessageCircle,
  ArrowRight,
  Calendar,
  Clock
} from 'lucide-react';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams?.get('name') || 'Parent';
  const studentClass = searchParams?.get('class') || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle size={48} className="text-white" />
          </motion.div>

          <h1 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
            🎉 Seat Reserved Successfully!
          </h1>
          
          <p className="text-xl text-gray-700 mb-8">
            Thank you, <strong>{name}</strong>! Your child's seat in <strong>Class {studentClass}</strong> for Batch 2026-27 is confirmed.
          </p>

          {/* What's Next */}
          <div className="bg-blue-50 rounded-xl p-6 mb-8 text-left">
            <h2 className="font-bold text-lg text-blue-950 mb-4">What Happens Next?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Call Within 24 Hours</p>
                  <p className="text-sm text-gray-600">Our counselor will call you on your WhatsApp number to confirm details</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Orientation - Feb 15, 2026</p>
                  <p className="text-sm text-gray-600">Meet teachers, get study materials, complete payment</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shrink-0 text-white font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Classes Start - Mar 1, 2026</p>
                  <p className="text-sm text-gray-600">Your child begins the transformation journey!</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-4">
            <a
              href="https://wa.me/919311933961?text=Hi, I just registered for Batch 2026-27"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-green-700 transition-all"
            >
              <MessageCircle size={20} />
              Message Us on WhatsApp
            </a>

            <Link
              href="/admission?plan=elite&source=batch_landing"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-lg font-bold hover:shadow-lg transition-all"
            >
              Complete Full Enrollment <ArrowRight size={20} />
            </Link>

            <Link
              href="/"
              className="block text-gray-600 hover:text-blue-950 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="text-center mt-8 text-gray-600">
          <p className="mb-2">Need immediate help?</p>
          <a href="tel:+919311933961" className="text-orange-600 font-bold hover:underline">
            📞 Call +91 93119 33961
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}