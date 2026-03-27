'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/shared/Navbar';
import { 
  CheckCircle,
  Calendar,
  Clock,
  Video,
  Phone,
  MessageCircle,
  Download,
  ArrowRight,
  Loader2
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function WebinarSuccessPage() {
  const searchParams = useSearchParams();
  const registrationId = searchParams.get('id');
  
  const [webinarData, setWebinarData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (registrationId) {
      fetchWebinarData();
    } else {
      setError('No registration ID found');
      setLoading(false);
    }
  }, [registrationId]);

  const fetchWebinarData = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/public/webinar/${registrationId}`
      );
      const data = await response.json();

      if (data.success) {
        setWebinarData(data.data);
      } else {
        setError('Registration not found');
      }
    } catch (err) {
      setError('Failed to load registration details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white font-poppins flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-orange-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading registration details...</p>
        </div>
      </div>
    );
  }

  if (error || !webinarData) {
    return (
      <div className="min-h-screen bg-white font-poppins">
        <Navbar activePage="home" ctaText="Enroll Now" ctaHref="/admission" />
        <div className="max-w-2xl mx-auto px-6 py-32 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">❌</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Registration Not Found</h1>
          <p className="text-gray-600 mb-8">{error}</p>
          <Link 
            href="/webinar"
            className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors"
          >
            Register Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white font-poppins">
      
      <Navbar activePage="home" ctaText="Enroll Now" ctaHref="/admission" />

      {/* Success Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={48} className="text-green-600" />
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-4">
              Registration Successful!
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-xl text-gray-600 mb-8">
              You're all set for the webinar. We'll send the Zoom link on WhatsApp.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Webinar Details Card */}
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn delay={0.4}>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-950 to-blue-900 px-8 py-6">
                <h2 className="text-2xl font-bold text-white">Your Webinar Details</h2>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Student Name</p>
                    <p className="text-lg font-bold text-gray-900">{webinarData.student.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Class</p>
                    <p className="text-lg font-bold text-gray-900">Class {webinarData.student.class}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Parent Name</p>
                    <p className="text-lg font-bold text-gray-900">{webinarData.parent.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Contact Number</p>
                    <p className="text-lg font-bold text-gray-900">{webinarData.parent.phone}</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <div className="grid md:grid-cols-2 gap-6 text-center">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <Calendar size={24} className="text-blue-600 mx-auto mb-2" />
                      <p className="text-xs text-gray-600 mb-1">Schedule</p>
                      <p className="font-bold text-gray-900">Every Saturday</p>
                    </div>
                    <div className="p-4 bg-teal-50 rounded-lg">
                      <Video size={24} className="text-teal-600 mx-auto mb-2" />
                      <p className="text-xs text-gray-600 mb-1">Platform</p>
                      <p className="font-bold text-gray-900">Live on Zoom</p>
                    </div>
                  </div>
                </div>

                {webinarData.parent.wantsCounselling && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Phone size={20} className="text-yellow-700 mt-0.5" />
                      <div>
                        <p className="font-bold text-yellow-900 mb-1">Counselling Requested</p>
                        <p className="text-sm text-yellow-800">
                          Our academic counsellor will call you within 24 hours
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What's Next */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn delay={0.5}>
            <h3 className="text-2xl font-bold text-center mb-8 text-blue-950">What Happens Next?</h3>
          </FadeIn>

          <div className="space-y-4">
            {[
              {
                icon: MessageCircle,
                title: 'WhatsApp Confirmation',
                desc: 'You\'ll receive webinar details on WhatsApp before Saturday'
              },
              {
                icon: Video,
                title: 'Zoom Link Shared',
                desc: 'Join link will be sent on WhatsApp before the webinar starts'
              },
              {
                icon: Calendar,
                title: 'Join on Saturday',
                desc: 'We conduct FREE webinars every Saturday for parents and students'
              },
            ].map((step, idx) => (
              <FadeIn delay={0.6 + idx * 0.1} key={idx}>
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                    <step.icon size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn delay={0.9}>
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Want to Enroll Now?</h3>
              <p className="text-orange-100 mb-6">
                Skip the webinar and enroll directly in SkillSnap Career Accelerator
              </p>
              <Link 
                href="/admission"
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                Enroll Now
                <ArrowRight size={20} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 text-gray-400 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm">&copy; 2026 SkillSnap Learning Pvt. Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}