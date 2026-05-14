// components/careers/BenefitsSection.jsx
"use client";

import { Briefcase, TrendingUp, Users, Heart } from "lucide-react";

const benefits = [
  {
    icon: Briefcase,
    color: "#FF6B2C",
    bg: "rgba(255,107,44,0.12)",
    title: "Impact-Driven Work",
    desc: "Every feature you build directly shapes how students learn and grow every day.",
  },
  {
    icon: TrendingUp,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Learning Culture",
    desc: "We invest in our people — through mentorship, resources, and real challenges.",
  },
  {
    icon: Users,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Supportive Team",
    desc: "A team that celebrates wins together and helps each other through the hard parts.",
  },
  {
    icon: Heart,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Work-Life Balance",
    desc: "We believe great work comes from people who are rested, healthy, and happy.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Benefits
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Why You'll Love
              <br className="hidden sm:block" /> Working Here
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            Because great work happens in the right environment — and we work
            hard to build that every day.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  border: "1px solid #E8ECF4",
                  background: "white",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: b.bg }}
                >
                  <Icon size={19} style={{ color: b.color }} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                    {b.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {b.desc}
                  </p>
                </div>
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: b.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default BenefitsSection;