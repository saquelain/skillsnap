// components/why/FeaturesSection.tsx
"use client";

import React from "react";
import { BarChart3, Brain, MousePointer2, BookOpen, Trophy, Users } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Progress Tracking",
    desc: "See real improvement with detailed insights and analytics every week.",
  },
  {
    icon: Brain,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Personalized Learning",
    desc: "Content tailored to each student's unique pace and learning style.",
  },
  {
    icon: MousePointer2,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Interactive Modules",
    desc: "Learn through quizzes, activities, and engaging visual content.",
  },
  {
    icon: BookOpen,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "Structured Curriculum",
    desc: "No confusion — just clear, organized learning paths chapter by chapter.",
  },
  {
    icon: Trophy,
    color: "#F97316",
    bg: "rgba(249,115,22,0.12)",
    title: "Gamified Experience",
    desc: "Earn rewards and badges that keep students motivated every single day.",
  },
  {
    icon: Users,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Parent Insights",
    desc: "Stay updated with your child's growth, achievements, and weak areas.",
  },
];

export const FeaturesSection = () => {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(26,58,143,0.6) 0%, transparent 50%),
                            radial-gradient(circle at 20% 80%, rgba(255,107,44,0.06) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Platform Features
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Everything Your Child
              <br className="hidden sm:block" /> Needs to Succeed
            </h2>
          </div>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            Comprehensive tools designed to make learning effective and enjoyable.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: f.bg }}
                >
                  <Icon size={19} style={{ color: f.color }} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-white leading-tight">
                    {f.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {f.desc}
                  </p>
                </div>
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: f.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};