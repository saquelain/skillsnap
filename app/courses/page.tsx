'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useBatchTimer } from '@/hooks/useBatchTimer';
import { Clock } from 'lucide-react';
import { 
  CheckCircle, 
  X,
  Award,
  BookOpen,
  Users,
  Headphones,
  TrendingUp,
  Shield,
  Smartphone,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const PLANS = {
  basic: {
    id: 'basic',
    name: 'Basic Learning',
    price: 7999,
    originalPrice: 12999,
    discount: '38% OFF',
    tagline: 'Perfect Start for Academic Excellence',
    color: 'blue',
    features: {
      subjects: ['English', 'Maths', 'Science'],
      dailyTests: false,
      weeklyTests: true,
      monthlyTests: true,
      downloadableNotes: false,
      premiumNotes: false,
      futureTechSkills: false,
      helpdesk: 'On-Time',
      helpdesk247: false,
      careerCounselling: false,
      parentDashboard: false,
      parentApp: false,
    },
    emi: 'Emi Options available upto 12 months',
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced Learning',
    price: 17999,
    originalPrice: 29999,
    discount: '40% OFF',
    tagline: 'Complete Academic Support',
    color: 'purple',
    features: {
      subjects: ['English', 'Maths', 'Science', 'Social Studies'],
      dailyTests: true,
      weeklyTests: true,
      monthlyTests: true,
      downloadableNotes: true,
      premiumNotes: false,
      futureTechSkills: false,
      helpdesk: '24×7',
      helpdesk247: true,
      careerCounselling: 'Every 6 months',
      parentDashboard: false,
      parentApp: false,
    },
    emi: 'Emi Options available upto 12 months',
  },
  elite: {
    id: 'elite',
    name: 'Elite Learning',
    price: 23999,
    originalPrice: 39999,
    discount: '40% OFF',
    badge: 'Best Value',
    recommended: true,
    tagline: 'Complete Learning + Future Skills',
    color: 'orange',
    features: {
      subjects: ['English', 'Maths', 'Science', 'Social Studies', 'Coding'],
      dailyTests: true,
      weeklyTests: true,
      monthlyTests: true,
      downloadableNotes: true,
      premiumNotes: true,
      futureTechSkills: true,
      helpdesk: '24×7',
      helpdesk247: true,
      careerCounselling: 'Every 3 months',
      parentDashboard: true,
      parentApp: true,
    },
    emi: 'No-cost EMI up to 12 months',
  },
};

const COMPARISON_FEATURES = [
  { label: 'Subjects Covered', key: 'subjects' },
  { label: 'Daily Tests', key: 'dailyTests' },
  { label: 'Weekly Tests', key: 'weeklyTests' },
  { label: 'Monthly Tests', key: 'monthlyTests' },
  { label: 'Downloadable Notes & Study Materials', key: 'downloadableNotes' },
  { label: 'Premium Notes & Special Materials', key: 'premiumNotes' },
  { label: 'Future Tech Skills (Coding)', key: 'futureTechSkills', highlight: true },
  { label: 'Helpdesk Support', key: 'helpdesk' },
  { label: 'Career Counselling Sessions', key: 'careerCounselling' },
  { label: 'Parent Dashboard (Daily Insights)', key: 'parentDashboard', highlight: true },
  { label: 'Parent Live Tracking App', key: 'parentApp', highlight: true },
];

const LIFE_SKILLS_BUNDLE = {
  id: 'lifeskills',
  name: 'SkillSnap Life Skills Growth Bundle',
  price: 15300,
  originalPrice: 34000,
  discount: '55% OFF',
  tagline: 'Essential Life Skills for the Real World',
  freeWithElite: true,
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

export default function CoursesPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>('elite');
  const [selectedLifeSkill, setSelectedLifeSkill] = useState<number | null>(null);
  const { timeRemaining, isLoading } = useBatchTimer();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

  const renderFeatureValue = (plan: typeof PLANS.basic | typeof PLANS.advanced | typeof PLANS.elite, feature: typeof COMPARISON_FEATURES[0]) => {
    const value = plan.features[feature.key as keyof typeof plan.features];

    if (Array.isArray(value)) {
      return (
        <div className="text-sm text-gray-700">
          {value.join(', ')}
        </div>
      );
    }

    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircle size={20} className="text-green-600 mx-auto" />
      ) : (
        <X size={20} className="text-gray-300 mx-auto" />
      );
    }

    if (typeof value === 'string') {
      return <div className="text-sm text-gray-700">{value}</div>;
    }

    return <X size={20} className="text-gray-300 mx-auto" />;
  };

  const getDisplayPrice = (annualPrice: number) => {
    if (billingPeriod === 'monthly') {
      return Math.round(annualPrice / 12);
    }
    return annualPrice;
  };

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      <Navbar activePage="courses" ctaText="Enroll Now" ctaHref="/admission" />

      {/* Life Skills Free Offer Banner */}
      {!isLoading && (
        <div className="fixed top-20 w-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-3 z-40 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎁</span>
              <span className="font-bold">Life Skills Bundle (Worth ₹34,000) FREE with Elite Learning!</span>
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
      <section className="relative pt-44 pb-16 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6">
              <GraduationCap size={16} />
              <span>Our Course Plans</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-4">
              Comprehensive CBSE Online Courses Based on NCERT
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 mt-2">
                Your Child's Success
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From basic academics to future-ready skills — we have the right plan for every student.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Pricing Plans with Inline Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Billing Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center bg-white rounded-full p-1.5 shadow-md border border-gray-200">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                  billingPeriod === 'monthly'
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                  billingPeriod === 'annual'
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Annual
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            
            {/* Basic Plan */}
            <FadeIn delay={0}>
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900">{PLANS.basic.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{PLANS.basic.tagline}</p>
                  
                  <div className="mt-6 mb-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-blue-950">
                        ₹{getDisplayPrice(PLANS.basic.price).toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-sm">
                        /{billingPeriod === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingPeriod === 'annual' && (
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-gray-400 line-through text-sm">₹{PLANS.basic.originalPrice.toLocaleString()}</span>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PLANS.basic.discount}</span>
                      </div>
                    )}
                    {billingPeriod === 'monthly' && (
                      <p className="text-xs text-gray-500 mt-1.5">Billed annually at ₹{PLANS.basic.price.toLocaleString()}</p>
                    )}
                    {billingPeriod === 'annual' && (
                      <p className="text-xs text-gray-400 mt-2">{PLANS.basic.emi}</p>
                    )}
                  </div>

                  <Link
                    href="/admission?plan=basic"
                    className="block w-full text-center py-3 mt-6 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Enroll Now
                  </Link>
                </div>

                {/* Features */}
                <div className="border-t border-gray-100 px-8 py-6">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">What&apos;s included</p>
                  <ul className="space-y-3">
                    {[
                      'English, Maths & Science',
                      'Weekly Tests',
                      'Monthly Tests',
                      'On-Time Helpdesk Support',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

            {/* Advanced Plan */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900">{PLANS.advanced.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{PLANS.advanced.tagline}</p>
                  
                  <div className="mt-6 mb-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-blue-950">
                        ₹{getDisplayPrice(PLANS.advanced.price).toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-sm">
                        /{billingPeriod === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingPeriod === 'annual' && (
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-gray-400 line-through text-sm">₹{PLANS.advanced.originalPrice.toLocaleString()}</span>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PLANS.advanced.discount}</span>
                      </div>
                    )}
                    {billingPeriod === 'monthly' && (
                      <p className="text-xs text-gray-500 mt-1.5">Billed annually at ₹{PLANS.advanced.price.toLocaleString()}</p>
                    )}
                    {billingPeriod === 'annual' && (
                      <p className="text-xs text-gray-400 mt-2">{PLANS.advanced.emi}</p>
                    )}
                  </div>

                  <Link
                    href="/admission?plan=advanced"
                    className="block w-full text-center py-3 mt-6 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Enroll Now
                  </Link>
                </div>

                {/* Features */}
                <div className="border-t border-gray-100 px-8 py-6">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Everything in Basic, plus</p>
                  <ul className="space-y-3">
                    {[
                      'Social Studies added (4 subjects)',
                      'Daily Tests',
                      'Downloadable Notes & Study Materials',
                      '24×7 Helpdesk Support',
                      'Career Counselling (Every 6 months)',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

            {/* Elite Plan (Recommended) */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-400 overflow-hidden relative">
                <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center py-2.5 font-bold text-sm tracking-wide">
                  ⭐ Best Value — Most Popular
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900">{PLANS.elite.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{PLANS.elite.tagline}</p>
                  
                  <div className="mt-6 mb-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-blue-950">
                        ₹{getDisplayPrice(PLANS.elite.price).toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-sm">
                        /{billingPeriod === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingPeriod === 'annual' && (
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-gray-400 line-through text-sm">₹{PLANS.elite.originalPrice.toLocaleString()}</span>
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PLANS.elite.discount}</span>
                      </div>
                    )}
                    {billingPeriod === 'monthly' && (
                      <p className="text-xs text-gray-500 mt-1.5">Billed annually at ₹{PLANS.elite.price.toLocaleString()}</p>
                    )}
                    {billingPeriod === 'annual' && (
                      <p className="text-xs text-gray-600 font-bold mt-2">{PLANS.elite.emi}</p>
                    )}
                  </div>

                  <Link
                    href="/admission?plan=elite"
                    className="block w-full text-center py-3 mt-6 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:shadow-lg transition-all"
                  >
                    Enroll Now
                  </Link>

                  {/* Free Life Skills Badge */}
                  <div className="mt-4 bg-purple-50 border border-purple-200 rounded-lg px-4 py-2.5 flex items-center gap-2">
                    <span className="text-lg">🎁</span>
                    <span className="text-xs font-semibold text-purple-700">Life Skills Bundle (₹34,000 value) FREE</span>
                  </div>
                </div>

                {/* Features */}
                <div className="border-t border-orange-100 px-8 py-6 bg-orange-50/30">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Everything in Advanced, plus</p>
                  <ul className="space-y-3">
                    {[
                      'Coding & Future Tech Skills',
                      'Premium Notes & Special Materials',
                      'Career Counselling (Every 3 months)',
                      'Parent Dashboard (Daily Insights)',
                      'Parent Live Tracking App',
                      'Life Skills Growth Bundle (8 categories)',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle size={16} className="text-orange-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* New Courses Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 via-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-bold mb-4">
                <Sparkles size={16} />
                <span>Exciting New Additions</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-3">
                Explore Our Latest Courses
              </h2>
              <p className="text-xl text-gray-600">
                Beyond academics — specialized programs to prepare students for tomorrow
              </p>
            </div>
          </FadeIn>

          {/* Course Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Life Skills Bundle Card */}
            <FadeIn delay={0.1}>
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl shadow-lg border-2 border-purple-300 overflow-hidden transition-all hover:shadow-xl">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center py-2 font-bold text-sm">
                  🚀 Fast Growing Skills
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={20} className="text-purple-600" />
                    <h3 className="text-xl font-bold text-gray-900">Life Skills Bundle</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">8 essential skill categories for real-world success</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-purple-700">₹{LIFE_SKILLS_BUNDLE.price.toLocaleString()}</span>
                      <span className="text-gray-500">/year</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 line-through text-sm">₹{LIFE_SKILLS_BUNDLE.originalPrice.toLocaleString()}</span>
                      <span className="text-green-600 font-bold text-sm">{LIFE_SKILLS_BUNDLE.discount}</span>
                    </div>
                    <p className="text-xs text-purple-600 font-semibold mt-2">Real-world skills that schools don’t teach</p>
                  </div>

                  {/* Quick preview */}
                  <div className="mb-6 space-y-2">
                    {LIFE_SKILLS_BUNDLE.categories.slice(0, 3).map((cat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                        <span>{cat.icon}</span>
                        <span>{cat.title}</span>
                      </div>
                    ))}
                    <p className="text-xs text-purple-600 font-semibold">+ 5 more categories</p>
                  </div>

                  <Link 
                    href="/courses/life-skills"
                    className="block w-full text-center py-3 rounded-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </FadeIn>

            {/* Coding Course Card */}
            <FadeIn delay={0.2}>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl shadow-lg border-2 border-emerald-300 overflow-hidden transition-all hover:shadow-xl">
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-center py-2 font-bold text-sm">
                  💻 100% Practical Program
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={20} className="text-emerald-600" />
                    <h3 className="text-xl font-bold text-gray-900">Web Development & Digital Creation</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">From beginner to professional web developer in 12 months</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-emerald-700">₹9,999</span>
                      <span className="text-gray-500">/year</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 line-through text-sm">₹17,999</span>
                      <span className="text-green-600 font-bold text-sm">44% OFF</span>
                    </div>
                    <p className="text-xs text-emerald-600 font-semibold mt-2">Build real websites & launch your tech career</p>
                  </div>

                  {/* Quick preview */}
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-700">
                      <span>🌐</span>
                      <span>Digital & Internet Foundations</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-700">
                      <span>💻</span>
                      <span>Core Programming & Development</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-700">
                      <span>🛒</span>
                      <span>WordPress & Shopify Mastery</span>
                    </div>
                    <p className="text-xs text-emerald-600 font-semibold">+ 2 more modules</p>
                  </div>

                  <Link 
                    href="/courses/coding"
                    className="block w-full text-center py-3 rounded-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </FadeIn>

            {/* Add more course cards here in the future */}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-500">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of students already excelling with SkillSnap
          </p>
          <Link 
            href="/admission"
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            <Sparkles size={20} />
            <span>Enroll Now</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10 text-gray-400 text-center">
        <p>&copy; 2026 Skillsnap Learning Pvt. Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}