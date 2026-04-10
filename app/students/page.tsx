"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function StudentsPage() {
  return (
    <>
      <Navbar />

      <main className="pt-[80px] 2xl:pt-[112px]">
        {/* ── Drop page sections below this line, one by one ── */}

        {/* Example:
        <StudentsHero />
        <HowItWorks />
        <SubjectCoverage />
        <ProgressFeature />
        <Testimonials />
        <ContactCTA />
        */}
      </main>

      <Footer />
    </>
  );
}