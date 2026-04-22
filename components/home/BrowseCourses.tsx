'use client';

import React, { useState } from 'react';

const subjects = [
  // Class 6
  {
    class: 6,
    subject: 'Mathematics',
    emoji: '📐',
    bg: 'from-blue-50 to-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    desc: 'Numbers, fractions, geometry, data handling and more — explained simply.',
  },
  {
    class: 6,
    subject: 'Science',
    emoji: '🔬',
    bg: 'from-green-50 to-green-100',
    accent: 'text-green-600',
    border: 'border-green-200',
    desc: 'Food, living organisms, motion, light, and basic chemistry concepts.',
  },
  {
    class: 6,
    subject: 'English',
    emoji: '📖',
    bg: 'from-yellow-50 to-yellow-100',
    accent: 'text-yellow-600',
    border: 'border-yellow-200',
    desc: 'Grammar, comprehension, writing skills, and vocabulary building.',
  },
  {
    class: 6,
    subject: 'Social Science',
    emoji: '🌍',
    bg: 'from-orange-50 to-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    desc: 'History, geography, civics — understanding the world around us.',
  },

  // Class 7
  {
    class: 7,
    subject: 'Mathematics',
    emoji: '📐',
    bg: 'from-blue-50 to-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    desc: 'Integers, algebraic expressions, triangles, and data handling.',
  },
  {
    class: 7,
    subject: 'Science',
    emoji: '🔬',
    bg: 'from-green-50 to-green-100',
    accent: 'text-green-600',
    border: 'border-green-200',
    desc: 'Nutrition, respiration, weather, soil, and physical & chemical changes.',
  },
  {
    class: 7,
    subject: 'English',
    emoji: '📖',
    bg: 'from-yellow-50 to-yellow-100',
    accent: 'text-yellow-600',
    border: 'border-yellow-200',
    desc: 'Reading comprehension, creative writing, grammar and literature.',
  },
  {
    class: 7,
    subject: 'Social Science',
    emoji: '🌍',
    bg: 'from-orange-50 to-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    desc: 'Medieval history, environment, democracy, and livelihoods.',
  },

  // Class 8
  {
    class: 8,
    subject: 'Mathematics',
    emoji: '📐',
    bg: 'from-blue-50 to-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    desc: 'Rational numbers, linear equations, mensuration, and factorisation.',
  },
  {
    class: 8,
    subject: 'Science',
    emoji: '🔬',
    bg: 'from-green-50 to-green-100',
    accent: 'text-green-600',
    border: 'border-green-200',
    desc: 'Crop production, microorganisms, force, friction, sound, and light.',
  },
  {
    class: 8,
    subject: 'English',
    emoji: '📖',
    bg: 'from-yellow-50 to-yellow-100',
    accent: 'text-yellow-600',
    border: 'border-yellow-200',
    desc: 'Advanced grammar, essay writing, poetry appreciation and prose.',
  },
  {
    class: 8,
    subject: 'Social Science',
    emoji: '🌍',
    bg: 'from-orange-50 to-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    desc: 'Modern history, industries, public facilities, and the constitution.',
  },

  // Class 9
  {
    class: 9,
    subject: 'Mathematics',
    emoji: '📐',
    bg: 'from-blue-50 to-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    desc: 'Number systems, polynomials, coordinate geometry, triangles, and statistics.',
  },
  {
    class: 9,
    subject: 'Science',
    emoji: '🔬',
    bg: 'from-green-50 to-green-100',
    accent: 'text-green-600',
    border: 'border-green-200',
    desc: 'Matter, atoms, cells, motion, gravitation, work, and sound.',
  },
  {
    class: 9,
    subject: 'English',
    emoji: '📖',
    bg: 'from-yellow-50 to-yellow-100',
    accent: 'text-yellow-600',
    border: 'border-yellow-200',
    desc: 'Literature, writing formats, grammar in depth and reading skills.',
  },
  {
    class: 9,
    subject: 'Social Science',
    emoji: '🌍',
    bg: 'from-orange-50 to-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    desc: 'French Revolution, India & contemporary world, economics and democracy.',
  },

  // Class 10
  {
    class: 10,
    subject: 'Mathematics',
    emoji: '📐',
    bg: 'from-blue-50 to-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    desc: 'Real numbers, polynomials, quadratics, trigonometry, and probability.',
  },
  {
    class: 10,
    subject: 'Science',
    emoji: '🔬',
    bg: 'from-green-50 to-green-100',
    accent: 'text-green-600',
    border: 'border-green-200',
    desc: 'Chemical reactions, life processes, electricity, light, and evolution.',
  },
  {
    class: 10,
    subject: 'English',
    emoji: '📖',
    bg: 'from-yellow-50 to-yellow-100',
    accent: 'text-yellow-600',
    border: 'border-yellow-200',
    desc: 'First Flight, Footprints, writing tasks, grammar for board exams.',
  },
  {
    class: 10,
    subject: 'Social Science',
    emoji: '🌍',
    bg: 'from-orange-50 to-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    desc: 'Nationalism, resources, democracy, money, and globalisation.',
  },
];

const classes = [6, 7, 8, 9, 10];
const INITIAL_SHOW = 8;

export default function BrowseCourses() {
  const [activeClass, setActiveClass] = useState<number | 'all'>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeClass === 'all' ? subjects : subjects.filter((s) => s.class === activeClass);

  const displayed =
    activeClass === 'all' && !showAll ? filtered.slice(0, INITIAL_SHOW) : filtered;

  const handleClassChange = (cls: number | 'all') => {
    setActiveClass(cls);
    setShowAll(false);
  };

  return (
    <section className="bg-[#f8fafc] w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold text-orange-500 uppercase tracking-widest mb-3">
            Free Study Material
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Browse Courses by Class
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl">
            Explore free study content for Class 6 to 10 — no sign-up needed. Pick your class and start learning today.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10">
          <button
            onClick={() => handleClassChange('all')}
            className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
              activeClass === 'all'
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-500'
            }`}
          >
            All Grades
          </button>
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => handleClassChange(cls)}
              className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                activeClass === cls
                  ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-500'
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {displayed.map((item, i) => (
            <div
              key={`${item.class}-${item.subject}-${i}`}
              className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-2xl p-5 sm:p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200`}
            >
              {/* Top */}
              <div className="flex items-center justify-between">
                <span className="text-3xl">{item.emoji}</span>
                <span className="text-xs font-semibold bg-white/70 text-gray-600 px-2.5 py-1 rounded-full border border-white">
                  Class {item.class}
                </span>
              </div>

              {/* Subject & Desc */}
              <div>
                <h3 className={`text-base font-bold ${item.accent} mb-1`}>{item.subject}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>

              {/* CTA */}
              <a
                href="/free-resources"
                className={`mt-auto inline-flex items-center gap-1 text-sm font-semibold ${item.accent} hover:underline`}
              >
                Start Learning
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Show More — only in All Grades view */}
        {activeClass === 'all' && !showAll && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-orange-400 text-orange-500 text-sm font-semibold hover:bg-orange-50 transition-colors duration-200"
            >
              Show More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
