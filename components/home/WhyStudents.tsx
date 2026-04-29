"use client";

import {
  Compass,
  Calendar,
  HelpCircle,
  Shuffle,
  Frown,
  Map,
  LayoutList,
  CheckCircle,
  Target,
  Zap,
} from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const pairs = [
  {
    problem: {
      icon: Compass,
      title: "No Clear Direction",
      desc: "Students don't know what to study next or how to plan effectively. They waste hours without making real progress.",
    },
    solution: {
      icon: Map,
      title: "Structured Learning Path",
      desc: "SkillSnap gives every student a clear day-by-day plan — exactly what to study, in what order, and for how long.",
    },
    color: "#1A3A8F",
    bg: "#EEF3FF",
  },
  {
    problem: {
      icon: Calendar,
      title: "Inconsistent Routine",
      desc: "Without structure, consistency breaks and progress slows down. One missed day turns into a week.",
    },
    solution: {
      icon: LayoutList,
      title: "Daily Scheduled Lectures",
      desc: "Planned, streamed lectures keep students on track every day — building a habit that sticks through the year.",
    },
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    problem: {
      icon: HelpCircle,
      title: "Unresolved Doubts",
      desc: "Doubts pile up and create gaps in understanding. Students feel too embarrassed to ask in a crowded classroom.",
    },
    solution: {
      icon: CheckCircle,
      title: "Live Doubt Sessions",
      desc: "Ask any teacher directly in live sessions. No doubt goes unanswered — ever.",
    },
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    problem: {
      icon: Shuffle,
      title: "Random Practice",
      desc: "Practicing without strategy leads to poor results. Students repeat what they already know instead of fixing weak areas.",
    },
    solution: {
      icon: Target,
      title: "Smart Targeted Practice",
      desc: "Our quizzes and tests identify weak areas and focus practice exactly where it's needed most.",
    },
    color: "#D97706",
    bg: "#FFFBEB",
  },
  {
    problem: {
      icon: Frown,
      title: "Low Motivation",
      desc: "Traditional learning feels boring and hard to stick with. Students lose interest and disengage quickly.",
    },
    solution: {
      icon: Zap,
      title: "Gamified Learning",
      desc: "Rewards, badges, and a gamified system keep students engaged and motivated — making learning feel less like a chore.",
    },
    color: "#DC2626",
    bg: "#FEF2F2",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function WhyStudents() {
  return (
    <section className="w-full bg-[#F8F9FC] py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
            The Problem & The Fix
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1C2333] mb-3 leading-tight">
            Why Students Struggle Today
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-md mx-auto">
            It's not about hard work — it's about the wrong approach. Here's what goes wrong, and how SkillSnap fixes it.
          </p>
        </div>

        {/* Column headers — desktop only */}
        <div className="hidden sm:grid grid-cols-2 gap-6 mb-4 px-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
            <span className="text-[12px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              The Problem
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span className="text-[12px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              SkillSnap's Solution
            </span>
          </div>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-4">
          {pairs.map((pair, i) => {
            const ProblemIcon   = pair.problem.icon;
            const SolutionIcon  = pair.solution.icon;
            const isEven        = i % 2 === 0;

            return (
              <div
                key={i}
                className="grid grid-cols-1 sm:grid-cols-2 gap-0 rounded-2xl overflow-hidden"
                style={{
                  border: "1px solid #E8ECF4",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
              >
                {/* Problem card */}
                <div
                  className="flex items-start gap-4 p-5 sm:p-6"
                  style={{ background: "white" }}
                >
                  {/* Red problem icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "#FEF2F2" }}
                  >
                    <ProblemIcon size={17} style={{ color: "#EF4444" }} />
                  </div>
                  <div>
                    {/* Mobile label */}
                    <span className="sm:hidden text-[10px] font-bold text-[#EF4444] uppercase tracking-widest block mb-1">
                      Problem
                    </span>
                    <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] mb-1.5 leading-tight">
                      {pair.problem.title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                      {pair.problem.desc}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="hidden sm:block absolute"
                  style={{ width: 1 }}
                />

                {/* Solution card */}
                <div
                  className="flex items-start gap-4 p-5 sm:p-6 relative"
                  style={{
                    background: pair.bg,
                    borderLeft: `1px solid ${pair.color}15`,
                    borderTop: "1px solid #E8ECF4",
                  }}
                >
                  {/* Colored solution icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "white", boxShadow: `0 2px 8px ${pair.color}20` }}
                  >
                    <SolutionIcon size={17} style={{ color: pair.color }} />
                  </div>
                  <div>
                    {/* Mobile label */}
                    <span
                      className="sm:hidden text-[10px] font-bold uppercase tracking-widest block mb-1"
                      style={{ color: pair.color }}
                    >
                      SkillSnap's Fix
                    </span>
                    <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] mb-1.5 leading-tight">
                      {pair.solution.title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-[#4B5563] leading-relaxed">
                      {pair.solution.desc}
                    </p>
                  </div>

                  {/* Arrow connector — desktop */}
                  <div
                    className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full items-center justify-center z-10"
                    style={{
                      background: pair.color,
                      boxShadow: `0 2px 8px ${pair.color}40`,
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}