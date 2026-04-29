"use client";

import {
  LayoutList,
  Target,
  Headphones,
  Gamepad2,
  BarChart2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

// ── Data ─────────────────────────────────────────────────────────────────────

const stats = [
  { value: "50K+",  label: "Students Learning"    },
  { value: "200+",  label: "Free Resources"        },
  { value: "4.9★",  label: "Average Rating"        },
  { value: "8×",    label: "Better Results"         },
];

const features = [
  {
    icon: LayoutList,
    title: "Structured Learning Plan",
    desc: "Know exactly what to study every day — no guesswork, no wasted time.",
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
  },
  {
    icon: Target,
    title: "Smart Practice System",
    desc: "Focus on weak areas and improve with targeted tests and quizzes.",
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
  },
  {
    icon: Headphones,
    title: "Instant Doubt Support",
    desc: "Get help anytime from our mentors so your learning never stops.",
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
  },
  {
    icon: Gamepad2,
    title: "Engaging Learning Experience",
    desc: "Gamified system that keeps you motivated and consistent through the year.",
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
  },
  {
    icon: BarChart2,
    title: "Real Progress Tracking",
    desc: "Clear insights for students and parents to track improvement every week.",
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function WhyChooseUs() {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(26,58,143,0.6) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
              A Smarter Way to
              <br className="hidden sm:block" /> Learn & Improve
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base max-w-md">
              We turn confusion into clarity and hard work into real, measurable results.
            </p>
          </div>

          <Link
            href="/contact"
            className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] flex-shrink-0 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            Get Free Demo
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-14 p-5 sm:p-6 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {s.value}
              </p>
              <p className="text-[12px] sm:text-[13px] text-[#94A3B8] mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isLast = i === features.length - 1;

            return (
              <div
                key={i}
                className={`p-5 sm:p-6 rounded-2xl flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1 group ${
                  // center the last card if odd number
                  isLast && features.length % 3 !== 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: f.bg }}
                >
                  <Icon size={19} style={{ color: f.color }} />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-white mb-2 leading-tight">
                    {f.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                {/* Colored bottom accent line */}
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: f.color }}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 flex justify-center lg:hidden">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B]"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            Get Free Demo
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}