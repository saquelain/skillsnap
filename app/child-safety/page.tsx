// app/child-safety/page.tsx
import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { SafetyGridSection } from "@/components/safety/SafetyGridSection";
import { SafetyStepsSection } from "@/components/safety/SafetyStepsSection";
import { HowItWorksSafety } from "@/components/safety/HowItWorksSafety";
import { ParentsSection } from "@/components/safety/ParentsSection";
import { ResponsibilitySection } from "@/components/safety/ResponsibilitySection";
import { OrganizationSchema } from "@/components/shared/StructuredData";

const ChildSafetyPage = () => {
  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      <OrganizationSchema />
      <Navbar />

      {/* Hero */}
      <section
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "#0B1F4B" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 15% 50%, rgba(26,58,143,0.7) 0%, transparent 50%),
                              radial-gradient(circle at 85% 50%, rgba(255,107,44,0.08) 0%, transparent 50%)`,
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center gap-5">
          <span className="inline-block text-xs sm:text-sm font-bold text-[#FF6B2C] uppercase tracking-widest">
            Child Safety
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Your Child's Safety
            <br className="hidden sm:block" /> is Our Top Priority
          </h1>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl leading-relaxed">
            From secure data handling to moderated content and safe interactions,
            every layer of our platform is designed to protect and empower young learners.
          </p>
        </div>
      </section>

      <SafetyGridSection />
      <SafetyStepsSection />
      <HowItWorksSafety />
      <ParentsSection />
      <ResponsibilitySection />

      <Footer />
    </div>
  );
};

export default ChildSafetyPage;