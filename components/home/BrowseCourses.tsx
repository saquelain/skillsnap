'use client';

import React, { useState } from 'react';
import { Calculator, FlaskConical, BookOpen, Globe } from 'lucide-react';

type Subject = {
  class: number;
  subject: string;
  icon: React.ReactNode;
  iconBg: string;
  tag: string;
  desc: string;
};

const mkIcon = (Icon: React.ElementType, bg: string, color: string) => ({
  node: <Icon className={`w-5 h-5 ${color}`} />,
  bg,
});

const subjectConfig = [
  { subject: 'Mathematics', ...mkIcon(Calculator, 'bg-[#0c1e3d]', 'text-white'), tag: 'Core Subject' },
  { subject: 'Science',     ...mkIcon(FlaskConical, 'bg-orange-500', 'text-white'), tag: 'Core Subject' },
  { subject: 'English',     ...mkIcon(BookOpen, 'bg-purple-700', 'text-white'),  tag: 'Core Subject' },
  { subject: 'Social Science', ...mkIcon(Globe, 'bg-teal-600', 'text-white'),   tag: 'Core Subject' },
];

const descs: Record<string, Record<number, string>> = {
  Mathematics: {
    6:  'Numbers, fractions, geometry, data handling — explained step by step.',
    7:  'Integers, algebraic expressions, triangles, and data handling.',
    8:  'Rational numbers, linear equations, mensuration, and factorisation.',
    9:  'Number systems, polynomials, coordinate geometry, and statistics.',
    10: 'Real numbers, polynomials, quadratics, trigonometry, and probability.',
  },
  Science: {
    6:  'Food, living organisms, motion, light, and basic chemistry concepts.',
    7:  'Nutrition, respiration, weather, soil, and physical & chemical changes.',
    8:  'Crop production, microorganisms, force, friction, sound, and light.',
    9:  'Matter, atoms, cells, motion, gravitation, work, and sound.',
    10: 'Chemical reactions, life processes, electricity, light, and evolution.',
  },
  English: {
    6:  'Grammar, comprehension, writing skills, and vocabulary building.',
    7:  'Reading comprehension, creative writing, grammar and literature.',
    8:  'Advanced grammar, essay writing, poetry appreciation and prose.',
    9:  'Literature, writing formats, grammar in depth and reading skills.',
    10: 'First Flight, Footprints, writing tasks, grammar for board exams.',
  },
  'Social Science': {
    6:  'History, geography, civics — understanding the world around us.',
    7:  'Medieval history, environment, democracy, and livelihoods.',
    8:  'Modern history, industries, public facilities, and the constitution.',
    9:  'French Revolution, India & contemporary world, economics and democracy.',
    10: 'Nationalism, resources, democracy, money, and globalisation.',
  },
};

const classes = [6, 7, 8, 9, 10];

const subjects: Subject[] = classes.flatMap((cls) =>
  subjectConfig.map(({ subject, node, bg, tag }) => ({
    class: cls,
    subject,
    icon: node,
    iconBg: bg,
    tag,
    desc: descs[subject][cls],
  }))
);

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
    <section className="bg-[#f5f5f7] w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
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
                ? 'bg-[#0c1e3d] text-white border-[#0c1e3d] shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-[#0c1e3d] hover:text-[#0c1e3d]'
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
                  ? 'bg-[#0c1e3d] text-white border-[#0c1e3d] shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#0c1e3d] hover:text-[#0c1e3d]'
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
              className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top row: icon + class badge */}
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${item.iconBg}`}>
                  {item.icon}
                </div>
                <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full">
                  Class {item.class}
                </span>
              </div>

              {/* Subject & Desc */}
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">{item.subject}</h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>

              {/* CTA */}
              <a
                href="/free-resources"
                className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 hover:underline"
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
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-300 text-gray-600 text-sm font-semibold hover:border-[#0c1e3d] hover:text-[#0c1e3d] transition-colors duration-200"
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
