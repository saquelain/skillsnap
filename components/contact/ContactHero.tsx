// components/contact/ContactHero.tsx
"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";

interface ContactHeroProps {
  title: string;
  description: string;
}

export default function ContactHero({ title, description }: ContactHeroProps) {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#0B1F4B" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 50%, rgba(26,58,143,0.7) 0%, transparent 50%),
                            radial-gradient(circle at 85% 50%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center gap-5">

        {/* Label */}
        <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
          Contact Us
        </span>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {title}
        </h1>

        {/* Description */}
        <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>

        {/* Quick contact pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <a
            href="tel:+919217374255"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              textDecoration: "none",
            }}
          >
            <Phone size={14} style={{ color: "#FF6B2C" }} />
            +91 92173 74255
          </a>
          <a
            href="mailto:info@skillsnaplearning.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              textDecoration: "none",
            }}
          >
            <Mail size={14} style={{ color: "#FF6B2C" }} />
            info@skillsnaplearning.com
          </a>
        </div>

      </div>
    </section>
  );
}