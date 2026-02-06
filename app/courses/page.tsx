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
    emi: 'Up to 12 months',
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
    emi: 'Up to 12 months',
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
    emi: 'No-cost EMI up to 6 months',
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
              Choose the Perfect Plan for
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

      {/* Pricing Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {Object.values(PLANS).map((plan, idx) => (
              <FadeIn key={plan.id} delay={idx * 0.1}>
                <div className={`bg-white rounded-2xl shadow-lg border-2 overflow-hidden transition-all hover:shadow-xl ${
                  'recommended' in plan && plan.recommended ? 'border-orange-500 relative' : 'border-gray-100'
                }`}>
                  {'recommended' in plan && plan.recommended && (
                    <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center py-2 font-bold text-sm">
                      ⭐ {plan.badge}
                    </div>
                  )}
                  
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-sm text-gray-600 mb-6">{plan.tagline}</p>
                    
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-blue-950">₹{plan.price.toLocaleString()}</span>
                        <span className="text-gray-500">/year</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-gray-400 line-through text-sm">₹{plan.originalPrice.toLocaleString()}</span>
                        <span className="text-green-600 font-bold text-sm">{plan.discount}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">{plan.emi}</p>
                    </div>

                    <Link 
                      href={`/admission?plan=${plan.id}`}
                      className={`block w-full text-center py-3 rounded-lg font-bold transition-all ${
                        'recommended' in plan && plan.recommended
                          ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              Detailed Feature Comparison
            </h2>
          </FadeIn>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 text-left font-bold">Features</th>
                  <th className="p-4 text-center font-bold">Basic</th>
                  <th className="p-4 text-center font-bold">Advanced</th>
                  <th className="p-4 text-center font-bold bg-orange-600">Elite ⭐</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((feature, idx) => (
                  <tr key={idx} className={`border-b ${feature.highlight ? 'bg-orange-50' : idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <td className="p-4 font-semibold text-gray-800">
                      {feature.label}
                      {feature.highlight && <span className="ml-2 text-orange-600">★</span>}
                    </td>
                    <td className="p-4 text-center">{renderFeatureValue(PLANS.basic, feature)}</td>
                    <td className="p-4 text-center">{renderFeatureValue(PLANS.advanced, feature)}</td>
                    <td className="p-4 text-center bg-orange-50">{renderFeatureValue(PLANS.elite, feature)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                  🎁 FREE with Elite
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
                    <p className="text-xs text-purple-600 font-semibold mt-2">Free with Elite Plan</p>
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