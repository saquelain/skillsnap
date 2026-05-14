// components/careers/ExperienceSection.jsx
"use client";

import Image from "next/image";
import { CheckCircle2, Award, Zap, Users, Lightbulb } from "lucide-react";
import experience from "@/public/assets/career/experience.jpg";

const items = [
  {
    icon: Award,
    color: "#FF6B2C",
    bg: "rgba(255,107,44,0.12)",
    title: "Real Ownership",
    desc: "Work on meaningful problems from day one — no hand-holding, no waiting.",
  },
  {
    icon: Zap,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    title: "Fast Growth",
    desc: "Learn by doing, not waiting. Every week brings a new challenge.",
  },
  {
    icon: Users,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    title: "Collaborative Team",
    desc: "Work with people who support and challenge you in equal measure.",
  },
  {
    icon: Lightbulb,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    title: "Flexible Mindset",
    desc: "Ideas matter more than hierarchy — the best thinking always wins.",
  },
];

const ExperienceSection = () => {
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

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── Left: Text ── */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">
          <div className="flex flex-col gap-4">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
              The Experience
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              What You'll
              <br className="hidden sm:block" /> Experience
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed max-w-md">
              From day one you'll be doing real work that matters — not busy
              work, not shadow projects.
            </p>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-3">
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: item.bg }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-bold text-white mb-1">{item.title}</p>
                    <p className="text-[12.5px] text-[#94A3B8] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="relative flex-shrink-0 w-full max-w-sm lg:max-w-md">
          <div
            className="relative w-full rounded-3xl overflow-hidden"
            style={{
              aspectRatio: "4/3",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.25)",
            }}
          >
            <Image
              src={experience}
              alt="Team collaboration"
              fill
              className="object-cover"
            />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-5 -left-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(52,211,153,0.12)" }}
            >
              <CheckCircle2 size={18} style={{ color: "#34D399" }} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1C2333]">Growth Focused</p>
              <p className="text-[11px] text-[#6B7280]">From day one</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;