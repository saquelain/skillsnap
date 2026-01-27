'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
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

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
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