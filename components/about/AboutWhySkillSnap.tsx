// components/about/AboutWhySkillSnap.tsx
"use client";

import React from "react";
import { Gamepad2, Users, GraduationCap, Sparkles } from "lucide-react";

const cards = [
  {
    icon: Gamepad2,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Engaging Learning Experience",
    description: "Learning designed to keep students consistent, motivated, and distraction-free all year.",
  },
  {
    icon: Users,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Student-Centered Approach",
    description: "Built around real learning gaps and student behavior — not just syllabus delivery.",
  },
  {
    icon: GraduationCap,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Expert Educators",
    description: "Teachers who focus on outcomes and genuine understanding, not just completion.",
  },
  {
    icon: Sparkles,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "Holistic Development",
    description: "Beyond marks — we build clarity, confidence, and long-term academic growth.",
  },
];

export default function AboutWhySkillSnap() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Why SkillSnap Works
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Not Just Another
              <br className="hidden sm:block" /> Learning Platform
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-sm lg:text-right">
            A system built to deliver real, measurable results for every student.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  border: "1px solid #E8ECF4",
                  background: "white",
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: card.bg }}
                >
                  <Icon size={19} style={{ color: card.color }} />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Colored bottom accent line */}
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: card.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}