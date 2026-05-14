// components/careers/HiringProcessSection.jsx
"use client";

import { ClipboardList, Phone, Code2, Users } from "lucide-react";

const icons = [ClipboardList, Phone, Code2, Users];
const colors = [
  { color: "#60A5FA", bg: "rgba(96,165,250,0.12)" },
  { color: "#34D399", bg: "rgba(52,211,153,0.12)" },
  { color: "#A78BFA", bg: "rgba(167,139,250,0.12)" },
  { color: "#FBBF24", bg: "rgba(251,191,36,0.12)" },
];

const HiringProcessSection = ({ hiringSteps }) => {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            The Process
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
            Our Hiring Process
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-xl leading-relaxed">
            A simple, transparent path from application to offer — no surprises.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hiringSteps.map((step, i) => {
            const Icon = icons[i] || ClipboardList;
            const { color, bg } = colors[i] || colors[0];
            return (
              <div
                key={i}
                className="relative flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
                style={{
                  border: "1px solid #E8ECF4",
                  background: "white",
                }}
              >
                {/* Step number watermark */}
                <span
                  className="absolute top-4 right-4 text-[11px] font-black tracking-widest"
                  style={{ color: "#E8ECF4" }}
                >
                  {step.id}
                </span>

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: bg }}
                >
                  <Icon size={19} style={{ color }} />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {step.subtitle}
                  </p>
                </div>

                {/* Colored bottom accent */}
                <div
                  className="h-0.5 w-8 rounded-full mt-auto transition-all duration-300 group-hover:w-full"
                  style={{ background: color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HiringProcessSection;