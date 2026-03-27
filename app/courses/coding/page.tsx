'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/shared/Navbar';
import {
  CheckCircle,
  Sparkles,
  ArrowLeft,
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Code,
  Gift,
  Calendar,
  Monitor,
  Briefcase,
  Play,
} from 'lucide-react';

const CODING_COURSE = {
  id: 'coding',
  name: 'Web Development & Digital Creation',
  price: 9999,
  originalPrice: 17999,
  discount: '44% OFF',
  tagline: 'From Beginner to Professional Web Developer',
  description:
    'A complete 1-Year Practical Web Development Program designed to transform beginners into professional website and application developers. 100% practical, project-based, and industry-oriented.',
  duration: '15 months',
  durationDetail: '12 months + 3 months extended access',
  modules: 5,
  practical: '100% Practical',
  certificateIncluded: true,

  steps: [
    {
      title: 'Digital & Internet Foundations',
      icon: '🌐',
      topics: [
        'Understanding Websites, Web Applications & Mobile Applications',
        'Difference between Static & Dynamic Websites',
        'Introduction to UI/UX Design Principles',
        'Design Thinking Process',
        'Wireframing & Layout Planning',
        'Introduction to Canva (Design Basics)',
        'Introduction to Photoshop (Design Tools & Editing)',
        'Domain Name System (DNS) Explained',
        'Hosting Types (Shared, VPS, Cloud)',
        'Professional Email Setup & Configuration',
      ],
    },
    {
      title: 'Core Programming & Development',
      icon: '💻',
      topics: [
        'HTML – Complete Structure Building',
        'CSS – Styling & Responsive Design',
        'Flexbox & Grid Layouts',
        'JavaScript – DOM Manipulation & Interactivity',
        'PHP – Backend Logic & Server Processing',
        'Python – Backend Development Basics',
        'Database Integration (MySQL Basics)',
        'Forms & Validation',
        'Authentication Systems',
        'Live Coding Sessions Daily',
      ],
    },
    {
      title: 'WordPress & Shopify Mastery',
      icon: '🛒',
      topics: [
        'WordPress Installation & Setup',
        'Theme Customization',
        'Plugin Configuration',
        'SEO Optimization Basics',
        'Shopify Store Creation',
        'Product Listing & Management',
        'Payment Gateway Integration',
        'Order Management System',
        'Speed Optimization',
        'Security Best Practices',
      ],
    },
    {
      title: 'Real-Time Website Development',
      icon: '🚀',
      topics: [
        'Business Website Development',
        'Portfolio Website Creation',
        'Blog Website Development',
        'Complete E-commerce Website Build',
        'Hosting Deployment',
        'SSL Configuration',
        'Domain Mapping',
        'Professional Email Linking',
        'Performance Testing',
        'Client-Level Project Simulation',
      ],
    },
    {
      title: 'Advanced Practical & App Development',
      icon: '⚡',
      topics: [
        'Full Web Development Workflow',
        'Project Planning to Deployment',
        'Introduction to Mobile App Development Concepts',
        'API Integration Basics',
        'Advanced Photoshop Techniques',
        'Advanced Canva Designing',
        'UI/UX Case Studies',
        'Portfolio Development',
        'Freelancing Guidance',
        'Interview Preparation',
      ],
    },
  ],

  freeTools: [
    { text: 'Photoshop Access', icon: '🎨' },
    { text: 'Canva Pro Access', icon: '✏️' },
    { text: 'Free Domain Name', icon: '🌐' },
    { text: 'Free Hosting for Practice', icon: '☁️' },
    { text: 'Professional Email Setup', icon: '📧' },
    { text: 'Text Editors & Dev Tools', icon: '🛠️' },
    { text: '3 Months Extra Recorded Access', icon: '🎥' },
    { text: 'Lifetime Portfolio Guidance', icon: '📁' },
  ],

  careers: [
    'Freelance Web Developer',
    'E-commerce Developer',
    'WordPress Developer',
    'Frontend Developer',
    'Backend Developer',
    'UI/UX Designer',
    'Digital Product Creator',
    'Startup Website Consultant',
  ],

  certification: [
    'Verified Completion Certificate',
    'Project-Based Performance Evaluation',
    'Practical Skill Assessment',
    'Internship Recommendation Letter (Top Performers)',
    'Portfolio Verification Support',
  ],

  benefits: [
    { text: 'Build real websites from scratch', icon: Code },
    { text: 'Master frontend & backend development', icon: Monitor },
    { text: 'Launch your own e-commerce stores', icon: '🛒' },
    { text: 'Learn industry tools (Photoshop, Canva)', icon: '🎨' },
    { text: 'Get freelancing & career guidance', icon: Briefcase },
    { text: 'Create a professional portfolio', icon: '📁' },
  ],
};

const FadeIn = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function CodingCoursePage() {
  const [selectedModule, setSelectedModule] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      <Navbar
        activePage="courses"
        ctaText="Enroll Now"
        ctaHref="/admission?plan=coding"
      />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Courses</span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold mb-6">
                  <Code size={16} />
                  <span>Professional Program</span>
                </div>

                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-4">
                  {CODING_COURSE.name}
                </h1>

                <p className="text-xl text-gray-600 mb-6">
                  {CODING_COURSE.description}
                </p>

                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-700">
                      {CODING_COURSE.duration}
                    </div>
                    <div className="text-xs text-gray-600">
                      {CODING_COURSE.durationDetail}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-700">
                      {CODING_COURSE.modules}
                    </div>
                    <div className="text-sm text-gray-600">Modules</div>
                  </div>
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-700">
                      100%
                    </div>
                    <div className="text-sm text-gray-600">Practical</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl border-2 border-emerald-200 p-8">
                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-5xl font-extrabold text-emerald-700">
                      ₹{CODING_COURSE.price.toLocaleString()}
                    </span>
                    <span className="text-gray-500 text-lg">/year</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-gray-400 line-through">
                      ₹{CODING_COURSE.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-green-600 font-bold bg-green-100 px-3 py-1 rounded-full">
                      {CODING_COURSE.discount}
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  href="/admission?plan=coding"
                  className="block w-full text-center py-4 rounded-lg font-bold text-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg transition-all"
                >
                  Enroll Now
                </Link>

                <p className="text-sm text-gray-500 text-center mt-4">
                  ✓ Certificate included • EMI options available
                </p>

                {/* Quick highlights */}
                <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                  {[
                    'Live daily coding sessions',
                    'Free domain + hosting included',
                    '3 months extra recorded access',
                    'Internship recommendation for top performers',
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <CheckCircle
                        size={16}
                        className="text-emerald-500 shrink-0"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What You'll Learn — 5 Modules */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-4">
              What You&apos;ll Learn
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              A structured 5-step journey from digital foundations to professional
              web development
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CODING_COURSE.steps.map((step, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div
                  className={`bg-white rounded-2xl border-2 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedModule === idx
                      ? 'border-emerald-400 ring-2 ring-emerald-200'
                      : 'border-gray-100'
                  }`}
                  onClick={() =>
                    setSelectedModule(selectedModule === idx ? null : idx)
                  }
                >
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                        Step {idx + 1}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{step.icon}</span>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">
                      {step.topics.length} topics covered
                    </p>

                    {selectedModule !== idx && (
                      <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                        <span>View topics</span>
                        <ChevronRight size={16} />
                      </div>
                    )}
                  </div>

                  {/* Expandable topics */}
                  {selectedModule === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-100 bg-emerald-50 px-6 py-5"
                    >
                      <ul className="space-y-3">
                        {step.topics.map((topic, tIdx) => (
                          <li
                            key={tIdx}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <CheckCircle
                              size={16}
                              className="text-emerald-500 mt-0.5 shrink-0"
                            />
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

      {/* Free Tools & Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-4">
              Free Tools & Benefits Included
            </h2>
            <p className="text-center text-gray-600 mb-12">
              Everything you need to start building — at no extra cost
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CODING_COURSE.freeTools.map((tool, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex flex-col items-center text-center p-6 bg-emerald-50 rounded-2xl border border-emerald-100 hover:shadow-md transition-shadow">
                  <span className="text-3xl mb-3">{tool.icon}</span>
                  <span className="text-sm font-semibold text-gray-800">
                    {tool.text}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              Why Choose This Program
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CODING_COURSE.benefits.map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-emerald-50 rounded-xl">
                  {typeof benefit.icon === 'string' ? (
                    <span className="text-3xl shrink-0">{benefit.icon}</span>
                  ) : (
                    <benefit.icon
                      size={24}
                      className="text-emerald-600 shrink-0 mt-1"
                    />
                  )}
                  <p className="text-gray-700 font-medium">{benefit.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Class Schedule */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              Flexible Class Schedule
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <div className="p-8 bg-emerald-50 rounded-2xl border-2 border-emerald-200 text-center">
                <Calendar size={32} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Weekday Batch
                </h3>
                <p className="text-3xl font-extrabold text-emerald-700 mb-1">
                  1 Hour/Day
                </p>
                <p className="text-gray-600">Monday to Friday</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-8 bg-emerald-50 rounded-2xl border-2 border-emerald-200 text-center">
                <Calendar size={32} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Weekend Batch
                </h3>
                <p className="text-3xl font-extrabold text-emerald-700 mb-1">
                  2.5 Hours/Day
                </p>
                <p className="text-gray-600">Saturday & Sunday</p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3}>
            <div className="flex items-center justify-center gap-2 mt-6 text-gray-600">
              <Play size={16} className="text-emerald-600" />
              <span className="text-sm font-medium">
                All sessions are live and recorded for future access
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-4">
              Career Opportunities After Completion
            </h2>
            <p className="text-center text-gray-600 mb-12">
              Open doors to exciting tech careers and freelancing opportunities
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CODING_COURSE.careers.map((career, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-emerald-100">
                  <Briefcase size={18} className="text-emerald-600 shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    {career}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Certification */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              Professional Certification
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-emerald-100 rounded-lg">
                  <Award size={28} className="text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Web Development Certification
                  </h3>
                  <p className="text-gray-600">
                    Validates expertise in frontend, backend, CMS, e-commerce,
                    UI/UX, and hosting management
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {CODING_COURSE.certification.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <CheckCircle
                      size={18}
                      className="text-emerald-500 mt-0.5 shrink-0"
                    />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">
              How the Program Works
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {[
              {
                icon: Play,
                title: 'Live Daily Coding Sessions',
                description:
                  'Every session is hands-on. Students code live during class with expert instructors guiding every step.',
              },
              {
                icon: Code,
                title: 'Real-World Projects',
                description:
                  'Build actual websites — business sites, portfolios, blogs, and complete e-commerce stores.',
              },
              {
                icon: TrendingUp,
                title: 'Progress Tracking & Assessments',
                description:
                  'Regular practical assessments and project-based evaluations to track your growth.',
              },
              {
                icon: Award,
                title: 'Certification & Career Support',
                description:
                  'Earn a professional certification with internship recommendations for top performers.',
              },
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex items-start gap-6 p-6 bg-white rounded-xl shadow-sm border border-emerald-100">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <item.icon size={28} className="text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Start Your Web Development Journey Today
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Learn to build real websites and launch your tech career
            </p>
            <Link
              href="/admission?plan=coding"
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              <Sparkles size={20} />
              <span>
                Enroll Now — ₹{CODING_COURSE.price.toLocaleString()}
              </span>
            </Link>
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