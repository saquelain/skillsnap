// components/safety/ParentsSection.tsx
"use client";

import React from "react";
import { Eye, ShieldAlert, CheckCircle2, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const items = [
  {
    icon: Eye,
    color: "#60A5FA",
    bg: "rgba(96,165,250,0.12)",
    label: "Transparent Usage",
    desc: "Full visibility into what your child is studying and how they're progressing.",
  },
  {
    icon: ShieldAlert,
    color: "#34D399",
    bg: "rgba(52,211,153,0.12)",
    label: "No Hidden Risks",
    desc: "Every feature is vetted to ensure there are zero unsafe elements for children.",
  },
  {
    icon: CheckCircle2,
    color: "#FBBF24",
    bg: "rgba(251,191,36,0.12)",
    label: "Safe Content Only",
    desc: "All material is moderated, age-appropriate, and aligned to the curriculum.",
  },
  {
    icon: Users,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    label: "Controlled Access",
    desc: "Parents control what their child can access with role-based permissions.",
  },
];

export const ParentsSection = () => {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(26,58,143,0.6) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              For Parents
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Designed With
              <br className="hidden sm:block" /> Parents in Mind
            </h2>
          </div>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            We understand safety is your top priority — SkillSnap ensures a
            controlled, transparent, and secure environment.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex items-start gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: item.bg }}
                >
                  <Icon size={19} style={{ color: item.color }} />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-white leading-tight">
                    {item.label}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-[#0B1F4B] transition-all hover:-translate-y-0.5"
            style={{
              background: "#FF6B2C",
              boxShadow: "0 2px 12px rgba(255,107,44,0.35)",
              textDecoration: "none",
            }}
          >
            Talk to Our Team
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
};