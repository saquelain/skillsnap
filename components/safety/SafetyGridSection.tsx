// components/safety/SafetyGridSection.tsx
"use client";

import React from "react";
import { ShieldCheck, Eye, Users, Ban } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Secure Data Protection",
    desc: "We follow strict data protection practices to ensure all user information is safe and secure.",
  },
  {
    icon: Eye,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Content Moderation",
    desc: "All content is reviewed and monitored to ensure it is appropriate and educational.",
  },
  {
    icon: Users,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Parental Awareness",
    desc: "Parents stay informed with full transparency into their child's activity and progress.",
  },
  {
    icon: Ban,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "No Unsafe Interactions",
    desc: "We prevent unsafe communication and ensure a controlled learning environment.",
  },
];

export const SafetyGridSection = () => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            Our Safety Standards
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
            How We Keep Students Safe
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-xl leading-relaxed">
            Every layer of our platform is designed to protect and empower young learners.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon;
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
                  style={{ background: item.bg }}
                >
                  <Icon size={19} style={{ color: item.color }} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: item.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};