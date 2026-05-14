// components/safety/SafetyStepsSection.tsx
"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";

const steps = [
  "Secure login & authentication",
  "Role-based access control",
  "Activity monitoring & tracking",
  "Regular system audits",
  "No third-party data misuse",
];

export const SafetyStepsSection = () => {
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
              Platform Security
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Built With Safety
              <br className="hidden sm:block" /> at Every Step
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed max-w-md">
              Our infrastructure is built ground-up with security practices
              that protect every student on the platform.
            </p>
          </div>

          {/* Steps list */}
          <div className="flex flex-col gap-3">
            {steps.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 group"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: "rgba(52,211,153,0.12)" }}
                >
                  <CheckCircle2 size={16} style={{ color: "#34D399" }} />
                </div>
                <span className="text-[13.5px] font-medium text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Visual card ── */}
        <div className="relative flex-shrink-0 w-full max-w-sm">
          <div
            className="w-full p-6 rounded-3xl flex flex-col gap-5"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.20)",
            }}
          >
            {/* Card header */}
            <div className="flex items-center gap-3 pb-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(96,165,250,0.12)" }}
              >
                <ShieldCheck size={19} style={{ color: "#60A5FA" }} />
              </div>
              <div>
                <p className="text-[13px] font-bold text-white">Security Status</p>
                <p className="text-[11px] text-[#94A3B8]">All systems protected</p>
              </div>
              <div
                className="ml-auto px-2.5 py-1 rounded-full text-[11px] font-bold"
                style={{ background: "rgba(52,211,153,0.12)", color: "#34D399" }}
              >
                Active
              </div>
            </div>

            {/* Mock security rows */}
            {steps.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "#34D399" }}
                  />
                  <span className="text-[12px] text-[#94A3B8]">{item}</span>
                </div>
                <CheckCircle2 size={13} style={{ color: "#34D399" }} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};