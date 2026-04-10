"use client";

import React from "react";
import Link from "next/link";

export default function ParentsCTA() {
  return (
    <section
      className="w-full px-4 sm:px-10 lg:px-[180px] py-[100px] flex flex-col items-center gap-9"
      style={{
        background: "linear-gradient(135deg, #6C63FF 0%, #A855F7 100%)",
      }}
    >
      {/* Text */}
      <div className="flex flex-col items-center text-center gap-4 max-w-[900px]">
        <h2 className="text-[#E2E0E5] text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.2] font-poppins">
          Give Your Child the Learning Advantage Today
        </h2>
        <p className="text-[#F2F2F7] text-base sm:text-lg leading-[27px] font-poppins">
          Start early. Stay involved. See real results.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="mailto:support@skillsnaplearning.com"
          className="px-10 py-4 bg-white rounded-[10px] text-[#042F87] text-base font-semibold leading-[24px] font-poppins hover:opacity-90 transition"
        >
          Email Us
        </Link>
        <Link
          href="tel:+919311933962"
          className="px-10 py-4 rounded-[10px] border border-white text-white text-base font-semibold leading-[24px] font-poppins hover:bg-white/10 transition"
        >
          Call Us Now
        </Link>
      </div>
    </section>
  );
}