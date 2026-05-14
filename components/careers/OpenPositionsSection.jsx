// components/careers/OpenPositionsSection.jsx
"use client";

import { ArrowRight, MapPin, Briefcase } from "lucide-react";
import Link from "next/link";

const OpenPositionsSection = ({ jobs }) => {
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
              Open Roles
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Open Positions
            </h2>
          </div>
          <p className="text-[#94A3B8] text-sm sm:text-base max-w-sm lg:text-right leading-relaxed">
            Find the role that fits your passion and help us build the future of learning.
          </p>
        </div>

        {/* Job cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="flex flex-col gap-5 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Title + type badge */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-bold text-white leading-tight">
                  {job.title}
                </h3>
                <span
                  className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold"
                  style={{
                    background: "rgba(255,107,44,0.12)",
                    color: "#FF6B2C",
                  }}
                >
                  {job.type}
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5">
                <MapPin size={13} style={{ color: "#94A3B8" }} />
                <span className="text-[12px] text-[#94A3B8]">{job.location}</span>
              </div>

              {/* Description */}
              <p className="text-[12.5px] text-[#94A3B8] leading-relaxed flex-1">
                {job.desc}
              </p>

              {/* Divider */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }} />

              {/* Apply button */}
              <Link
                href={`/jobs/${job.slug}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[13.5px] font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#FF6B2C";
                  e.currentTarget.style.border = "1px solid #FF6B2C";
                  e.currentTarget.style.color = "#0B1F4B";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.15)";
                  e.currentTarget.style.color = "white";
                }}
              >
                Apply Now
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OpenPositionsSection;