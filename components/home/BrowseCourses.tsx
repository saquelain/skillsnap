"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  FlaskConical,
  Globe,
  BookOpen,
  ArrowRight,
  FileText,
  ClipboardList,
  ScrollText,
  BookMarked,
} from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const classes = [6, 7, 8, 9, 10];

type Resource = {
  label: string;
  slug: string;
  icon: React.ElementType;
  href: (cls: number) => string;
};

const resources: Resource[] = [
  { label: "NCERT Solutions", slug: "ncert-solutions", icon: BookMarked,   href: (c) => `/ncert-solutions/class-${c}` },
  { label: "Notes",           slug: "notes",           icon: FileText,     href: (c) => `/cbse-board/class-${c}-notes` },
  { label: "MCQs",            slug: "mcqs",            icon: ClipboardList, href: (c) => `/mcqs/class-${c}`            },
  { label: "Sample Papers",   slug: "sample-papers",   icon: ScrollText,   href: (c) => `/cbse-board/class-${c}-sample-papers` },
];

type Subject = {
  label: string;
  slug: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  desc: Record<number, string>;
};

const subjects: Subject[] = [
  {
    label: "Mathematics",
    slug: "maths",
    icon: Calculator,
    iconBg: "#EEF3FF",
    iconColor: "#1A3A8F",
    desc: {
      6:  "Numbers, fractions, geometry & data handling.",
      7:  "Integers, algebraic expressions & triangles.",
      8:  "Rational numbers, linear equations & mensuration.",
      9:  "Number systems, polynomials & coordinate geometry.",
      10: "Real numbers, quadratics, trigonometry & probability.",
    },
  },
  {
    label: "Science",
    slug: "science",
    icon: FlaskConical,
    iconBg: "#FFF7ED",
    iconColor: "#EA580C",
    desc: {
      6:  "Food, living organisms, motion, light & basic chemistry.",
      7:  "Nutrition, respiration, weather, soil & physical changes.",
      8:  "Crop production, microorganisms, force & sound.",
      9:  "Matter, atoms, cells, motion, gravitation & sound.",
      10: "Chemical reactions, life processes, electricity & light.",
    },
  },
  {
    label: "Social Science",
    slug: "social-science",
    icon: Globe,
    iconBg: "#ECFDF5",
    iconColor: "#059669",
    desc: {
      6:  "History, geography & civics — understanding the world.",
      7:  "Medieval history, environment & democracy.",
      8:  "Modern history, industries & the constitution.",
      9:  "French Revolution, India & the contemporary world.",
      10: "Nationalism, resources, democracy & globalisation.",
    },
  },
  {
    label: "English",
    slug: "english",
    icon: BookOpen,
    iconBg: "#F5F3FF",
    iconColor: "#7C3AED",
    desc: {
      6:  "Grammar, comprehension, writing & vocabulary.",
      7:  "Reading comprehension, creative writing & grammar.",
      8:  "Advanced grammar, essay writing & poetry.",
      9:  "Literature, writing formats & grammar in depth.",
      10: "First Flight, Footprints, writing & board grammar.",
    },
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function BrowseCourses() {
  const [activeClass, setActiveClass] = useState(6);

  return (
    <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Free Study Material
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] leading-tight">
              Browse by Class
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base mt-2 max-w-md">
              Free NCERT solutions, notes, MCQs & sample papers — no sign-up needed.
            </p>
          </div>

          {/* Class filter pills */}
          <div className="flex gap-2 flex-wrap">
            {classes.map((cls) => (
              <button
                key={cls}
                onClick={() => setActiveClass(cls)}
                className="px-4 py-2 rounded-full text-[13px] font-semibold border transition-all duration-200 cursor-pointer"
                style={{
                  background:   activeClass === cls ? "#1A3A8F" : "white",
                  color:        activeClass === cls ? "white"   : "#6B7280",
                  borderColor:  activeClass === cls ? "#1A3A8F" : "#E8ECF4",
                  boxShadow:    activeClass === cls ? "0 2px 8px rgba(26,58,143,0.25)" : "none",
                }}
              >
                Class {cls}
              </button>
            ))}
          </div>
        </div>

        {/* Resource type tabs */}
        <div
          className="flex gap-2 mb-8 pb-1 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {resources.map((r) => {
            const Icon = r.icon;
            return (
              <Link
                key={r.slug}
                href={r.href(activeClass)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all hover:-translate-y-0.5"
                style={{
                  background: "#F8F9FC",
                  color: "#374151",
                  border: "1px solid #E8ECF4",
                  textDecoration: "none",
                }}
              >
                <Icon size={13} style={{ color: "#6B7280" }} />
                {r.label}
                <ArrowRight size={11} style={{ color: "#9CA3AF" }} />
              </Link>
            );
          })}
        </div>

        {/* Subject cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          key={activeClass}
          style={{ animation: "ssCardsIn 0.2s ease" }}
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <span
                key={subject.slug}
                // href={`/ncert-solutions/class-${activeClass}-${subject.slug}`}
                className="group flex flex-col gap-4 p-5 rounded-2xl border transition-all duration-250 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background:   "linear-gradient(135deg, #0B1F4B 0%, #1A3A8F 100%)",
                  borderColor:  "rgba(255,255,255,0.08)",
                  textDecoration: "none",
                }}
              >
                {/* Top row */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: subject.iconBg }}
                  >
                    <Icon size={18} style={{ color: subject.iconColor }} />
                  </div>
                  <span
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                  >
                    FREE
                  </span>
                </div>

                {/* Subject + class */}
                <div>
                  <p className="text-[15px] font-bold text-white mb-0.5">
                    {subject.label}
                  </p>
                  <p className="text-[11.5px] font-medium text-[#9CA3AF]">
                    Class {activeClass}
                  </p>
                </div>

                {/* Desc */}
                <p className="text-[12.5px] text-[rgba(255,255,255,0.55)] leading-relaxed flex-1">
                  {subject.desc[activeClass]}
                </p>

                {/* CTA */}
                <div
                  className="flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-200 group-hover:gap-2.5"
                  style={{ color: 'white' }}
                >
                  Start Learning
                  <ArrowRight size={13} />
                </div>
              </span>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/ncert-solutions"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md"
            style={{
              background: "#1A3A8F",
              color: "white",
              textDecoration: "none",
              boxShadow: "0 2px 10px rgba(26,58,143,0.25)",
            }}
          >
            View All Free Resources
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>

      <style>{`
        @keyframes ssCardsIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>
    </section>
  );
}