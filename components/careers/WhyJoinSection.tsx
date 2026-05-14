// components/careers/WhyJoinSection.tsx
"use client";

import React from "react";
import Image from "next/image";
import { Rocket, Users, Lightbulb, TrendingUp } from "lucide-react";
import whyjoin from "@/public/assets/career/why-join.jpg";

const points = [
  {
    icon: Rocket,
    color: "#FF6B2C",
    bg: "rgba(255,107,44,0.12)",
    title: "Real Impact",
    desc: "Work on a product that directly shapes how thousands of students learn every day.",
  },
  {
    icon: TrendingUp,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Fast Growth",
    desc: "A high-ownership environment where your work drives the roadmap.",
  },
  {
    icon: Users,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    title: "Great Team",
    desc: "Work alongside people who are sharp, supportive, and genuinely collaborative.",
  },
  {
    icon: Lightbulb,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "Ideas First",
    desc: "Your perspective matters here — good ideas win regardless of your title.",
  },
];

const WhyJoinSection = () => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── Left: Image ── */}
        <div className="relative flex-shrink-0 w-full max-w-sm lg:max-w-md">
          <div
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "4/3",
              border: "1px solid #E8ECF4",
              boxShadow: "0 16px 48px rgba(11,31,75,0.10)",
            }}
          >
            <Image
              src={whyjoin}
              alt="SkillSnap team"
              fill
              className="object-cover"
            />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-5 -right-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 8px 24px rgba(11,31,75,0.10)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255,107,44,0.12)" }}
            >
              <Rocket size={18} style={{ color: "#FF6B2C" }} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1C2333]">Join Our Team</p>
              <p className="text-[11px] text-[#6B7280]">Gurugram, Haryana</p>
            </div>
          </div>
        </div>

        {/* ── Right: Text ── */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">
          <div className="flex flex-col gap-4">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
              Why Join Us
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Why Join SkillSnap?
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed max-w-md">
              We're building a team that believes in growth, ownership, and
              making a real difference in how students learn.
            </p>
          </div>

          {/* Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
                  style={{
                    background: "rgba(26,58,143,0.03)",
                    border: "1px solid #E8ECF4",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: p.bg }}
                  >
                    <Icon size={18} style={{ color: p.color }} />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#1C2333] mb-1">{p.title}</p>
                    <p className="text-[12.5px] text-[#6B7280] leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyJoinSection;