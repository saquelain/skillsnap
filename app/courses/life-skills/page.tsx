'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/shared/Navbar';
import { useBatchTimer } from '@/hooks/useBatchTimer';
import { 
  CheckCircle, 
  Clock,
  Sparkles,
  ArrowLeft,
  Star,
  TrendingUp,
  Users,
  Award,
  ChevronRight
} from 'lucide-react';

const LIFE_SKILLS_BUNDLE = {
  id: 'lifeskills',
  name: 'SkillSnap Life Skills Growth Bundle',
  price: 15300,
  originalPrice: 34000,
  discount: '55% OFF',
  tagline: 'Essential Life Skills for the Real World',
  description: 'A comprehensive program designed to equip students with critical life skills that go beyond textbooks — preparing them for real-world challenges and future success.',
  duration: '12 months',
  sessions: '96 live sessions',
  certificateIncluded: true,
  categories: [
    {
      title: 'Communication Skills',
      icon: '🗣️',
      color: 'blue',
      topics: [
        'Public speaking & stage confidence',
        'Active listening & empathy',
        'Body language & non-verbal communication',
        'Storytelling & persuasion techniques',
        'Group discussion & debate skills',
      ],
    },
    {
      title: 'Money & Financial Literacy',
      icon: '💰',
      color: 'green',
      topics: [
        'Basics of saving, budgeting & spending wisely',
        'Understanding banks, UPI & digital payments',
        'Intro to investing & compound interest',
        'Needs vs wants — smart decision making',
        'Entrepreneurship mindset & pocket money management',
      ],
    },
    {
      title: 'Thinking & Problem Solving',
      icon: '🧠',
      color: 'purple',
      topics: [
        'Critical thinking & logical reasoning',
        'Creative problem solving (design thinking)',
        'Decision making under pressure',
        'Mind mapping & brainstorming techniques',
        'Real-world case studies & puzzles',
      ],
    },
    {
      title: 'Social & Leadership Skills',
      icon: '🤝',
      color: 'orange',
      topics: [
        'Teamwork & collaboration',
        'Conflict resolution & negotiation',
        'Empathy & emotional intelligence',
        'Leadership styles & taking initiative',
        'Community service & social responsibility',
      ],
    },
    {
      title: 'Career & Future Skills',
      icon: '🚀',
      color: 'red',
      topics: [
        'Career exploration & goal setting',
        'Resume building & self-introduction',
        'Interview skills & confidence building',
        'Time management & productivity habits',
        'Growth mindset & handling failure',
      ],
    },
    {
      title: 'Digital & Modern Skills',
      icon: '📱',
      color: 'teal',
      topics: [
        'Digital safety & online etiquette',
        'AI awareness & responsible tech use',
        'Content creation basics (blogs, videos)',
        'Research skills & fact-checking',
        'Personal branding & digital portfolio',
      ],
    },
    {
      title: 'Personal Development',
      icon: '🌟',
      color: 'amber',
      topics: [
        'Self-awareness & strengths discovery',
        'Stress management & mindfulness',
        'Healthy habits & routine building',
        'Journaling & self-reflection',
        'Confidence building & positive self-talk',
      ],
    },
    {
      title: 'Life Skills',
      icon: '🏠',
      color: 'indigo',
      topics: [
        'Basic first aid & safety awareness',
        'Cooking basics & nutrition awareness',
        'Household management & responsibility',
        'Travel planning & navigation skills',
        'Environmental awareness & sustainability',
      ],
    },
  ],
  benefits: [
    { text: 'Build confidence and self-esteem', icon: TrendingUp },
    { text: 'Develop critical thinking abilities', icon: '🧠' },
    { text: 'Learn real-world financial literacy', icon: '💰' },
    { text: 'Master communication and leadership', icon: Users },
    { text: 'Prepare for future career success', icon: '🚀' },
    { text: 'Gain practical life management skills', icon: '🏠' },
    ],
};

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function LifeSkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const { timeRemaining, isLoading } = useBatchTimer();

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      <Navbar activePage="courses" ctaText="Enroll Now" ctaHref="/admission?plan=lifeskills" />

      {/* Limited Time Offer Banner */}
      {!isLoading && (
        <div className="fixed top-20 w-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-3 z-40 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎁</span>
              <span className="font-bold">Get this FREE with Elite Learning Plan!</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="animate-pulse" />
              <span className="text-sm">Offer ends in:</span>
              <div className="bg-white text-purple-700 px-3 py-1 rounded-md font-mono font-bold text-sm">
                {String(timeRemaining.hours).padStart(2, '0')}:
                {String(timeRemaining.minutes).padStart(2, '0')}:
                {String(timeRemaining.seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-44 pb-16 overflow-hidden bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <Link 
            href="/courses"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Courses</span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-bold mb-6">
                  <Sparkles size={16} />
                  <span>New Course Launch</span>
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-4">
                  Life Skills Courses to Build Confidence, Communication &amp; Leadership
                  <span className="block text-2xl lg:text-3xl text-purple-600 font-semibold mt-2">
                    {LIFE_SKILLS_BUNDLE.name}
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 mb-6">
                  {LIFE_SKILLS_BUNDLE.description}
                </p>

                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">{LIFE_SKILLS_BUNDLE.duration}</div>
                    <div className="text-sm text-gray-600">Duration</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">{LIFE_SKILLS_BUNDLE.sessions}</div>
                    <div className="text-sm text-gray-600">Live Sessions</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">8</div>
                    <div className="text-sm text-gray-600">Categories</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl border-2 border-purple-200 p-8">
                {/* FREE with Elite badge */}
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-bold text-sm shadow-lg mb-6">
                  🎁 FREE with Elite Learning Plan!
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-5xl font-extrabold text-purple-700">₹{LIFE_SKILLS_BUNDLE.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-lg">/year</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-400 line-through">₹{LIFE_SKILLS_BUNDLE.originalPrice.toLocaleString()}</span>
                    <span className="text-green-600 font-bold bg-green-100 px-3 py-1 rounded-full">{LIFE_SKILLS_BUNDLE.discount}</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link
                    href="/admission?plan=lifeskills"
                    className="block w-full text-center py-4 rounded-lg font-bold text-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg transition-all"
                  >
                    Enroll in Life Skills Bundle
                  </Link>
                  <Link
                    href="/admission?plan=elite"
                    className="block w-full text-center py-4 rounded-lg font-bold text-lg border-2 border-purple-600 text-purple-600 hover:bg-purple-50 transition-all"
                  >
                    Get it FREE with Elite Plan
                  </Link>
                </div>

                <p className="text-sm text-gray-500 text-center mt-4">
                  ✓ Certificate included • No-cost EMI available
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              What Your Child Will Learn
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LIFE_SKILLS_BUNDLE.categories.map((category, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div
                  className={`bg-white rounded-2xl border-2 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedCategory === idx ? 'border-purple-400 ring-2 ring-purple-200' : 'border-gray-100'
                  }`}
                  onClick={() => setSelectedCategory(selectedCategory === idx ? null : idx)}
                >
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{category.icon}</span>
                      <h3 className="font-bold text-gray-900 text-lg">{category.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{category.topics.length} topics covered</p>
                    
                    {selectedCategory !== idx && (
                      <div className="flex items-center gap-2 text-purple-600 text-sm font-semibold">
                        <span>View topics</span>
                        <ChevronRight size={16} />
                      </div>
                    )}
                  </div>

                  {/* Expandable topics */}
                  {selectedCategory === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-100 bg-purple-50 px-6 py-5"
                    >
                      <ul className="space-y-3">
                        {category.topics.map((topic, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle size={16} className="text-purple-500 mt-0.5 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              Why Life Skills Matter
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIFE_SKILLS_BUNDLE.benefits.map((benefit, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-purple-50 rounded-xl">
                    {typeof benefit.icon === 'string' ? (
                    <span className="text-3xl shrink-0">{benefit.icon}</span>
                    ) : (
                    <benefit.icon size={24} className="text-purple-600 shrink-0 mt-1" />
                    )}
                    <p className="text-gray-700 font-medium">{benefit.text}</p>
                </div>
                </FadeIn>
            ))}
            </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              How the Program Works
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {[
              {
                icon: Users,
                title: 'Live Interactive Sessions',
                description: 'Engaging group sessions with expert instructors and peer learning',
              },
              {
                icon: Award,
                title: 'Practical Activities & Projects',
                description: 'Hands-on exercises and real-world scenarios for skill application',
              },
              {
                icon: TrendingUp,
                title: 'Progress Tracking',
                description: 'Regular assessments and personalized feedback on skill development',
              },
              {
                icon: CheckCircle,
                title: 'Certificate of Completion',
                description: 'Recognized certification upon successful program completion',
              },
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex items-start gap-6 p-6 bg-white rounded-xl shadow-sm border border-purple-100">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <item.icon size={28} className="text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Invest in Skills That Last a Lifetime
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Enroll now and give your child the advantage they deserve
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/admission?plan=lifeskills"
                className="inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                <Sparkles size={20} />
                <span>Enroll Now — ₹{LIFE_SKILLS_BUNDLE.price.toLocaleString()}</span>
              </Link>
              <Link 
                href="/admission?plan=elite"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all"
              >
                <span>Get it FREE with Elite</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-gray-400 text-center">
        <p>&copy; 2026 Skillsnap Learning Pvt. Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}