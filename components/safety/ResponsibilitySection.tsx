// components/safety/ResponsibilitySection.tsx
"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Encourage Supervised Learning",
    desc: "Sit with your child occasionally to understand what they're studying and how the platform works.",
  },
  {
    title: "Keep Login Credentials Secure",
    desc: "Never share your child's login details and ensure they use a strong, private password.",
  },
  {
    title: "Report Unusual Activity",
    desc: "If you notice anything unusual or concerning, report it to us immediately via our support channels.",
  },
  {
    title: "Stay Involved in Your Child's Learning",
    desc: "Regular check-ins on progress reports help you stay aligned with your child's academic journey.",
  },
];

export const ResponsibilitySection = () => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest mb-3">
              Shared Responsibility
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
              Safety is a
              <br className="hidden sm:block" /> Shared Responsibility
            </h2>
          </div>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            Small actions from parents and students together create
            a much safer learning environment for everyone.
          </p>
        </div>

        {/* Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
              style={{
                border: "1px solid #E8ECF4",
                background: "white",
              }}
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ background: "rgba(52,211,153,0.12)" }}
              >
                <CheckCircle2 size={19} style={{ color: "#34D399" }} />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                  {item.title}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};