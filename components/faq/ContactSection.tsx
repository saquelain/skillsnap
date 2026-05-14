// components/faq/ContactSection.tsx
"use client";

import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "#F8F9FC" }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 50%, rgba(26,58,143,0.04) 0%, transparent 50%),
                            radial-gradient(circle at 90% 50%, rgba(255,107,44,0.04) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-8 text-center">

        {/* Header */}
        <div className="flex flex-col gap-3">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            Still Need Help?
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C2333] leading-tight">
            Still Have Questions?
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base max-w-xl leading-relaxed">
            Looking for something you couldn't find? The support team of
            SkillSnap Learning is always there to help you out — whether
            you're a parent making decisions or a student figuring out where
            to start.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
          <a
            href="tel:+919217374255"
            className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 4px 16px rgba(11,31,75,0.06)",
              textDecoration: "none",
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
              style={{ background: "rgba(26,58,143,0.08)" }}
            >
              <Phone size={19} style={{ color: "#1A3A8F" }} />
            </div>
            <div className="text-left">
              <p className="text-[13.5px] font-bold text-[#1C2333]">Call Us Now</p>
              <p className="text-[12px] text-[#6B7280] mt-0.5">+91 9217374255</p>
            </div>
            <ArrowRight size={15} style={{ color: "#9CA3AF" }} className="ml-auto" />
          </a>

          <a
            href="https://wa.me/919311933962"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1 group"
            style={{
              background: "white",
              border: "1px solid #E8ECF4",
              boxShadow: "0 4px 16px rgba(11,31,75,0.06)",
              textDecoration: "none",
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
              style={{ background: "rgba(52,211,153,0.10)" }}
            >
              <MessageCircle size={19} style={{ color: "#34D399" }} />
            </div>
            <div className="text-left">
              <p className="text-[13.5px] font-bold text-[#1C2333]">WhatsApp Us</p>
              <p className="text-[12px] text-[#6B7280] mt-0.5">+91 9311933962</p>
            </div>
            <ArrowRight size={15} style={{ color: "#9CA3AF" }} className="ml-auto" />
          </a>
        </div>

        {/* Bottom CTA */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full p-5 sm:p-6 rounded-2xl"
          style={{ background: "white", border: "1px solid #E8ECF4" }}
        >
          <div className="text-left">
            <p className="text-[14px] sm:text-[15px] font-bold text-[#1C2333] mb-0.5">
              Want a personalised demo instead?
            </p>
            <p className="text-[12.5px] text-[#6B7280]">
              Talk to one of our academic mentors — we're happy to help.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] font-bold text-white flex-shrink-0 transition-all hover:-translate-y-0.5"
            style={{
              background: "#1A3A8F",
              boxShadow: "0 2px 10px rgba(26,58,143,0.25)",
              textDecoration: "none",
            }}
          >
            Book Free Demo →
          </Link>
        </div>

      </div>
    </section>
  );
}