// app/whyskillsnap/page.tsx
import React from "react";
import Navbar from "@/components/shared/Navbar";
import PageHeader from "@/components/shared/PageHeader";
import Footer from "@/components/shared/Footer";
import StrugglingSection from "@/components/why/StrugglingSection";
import { FeaturesSection } from "@/components/why/FeaturesSection";
import { HowItWorksSection } from "@/components/why/HowItWorksSection";
import { StatsSection } from "@/components/why/StatsSection";
import { DifferentiationSection } from "@/components/why/DifferentiationSection";
import { TrustSection } from "@/components/why/TrustSection";

const WhySkillSnapPage = () => {
  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      <Navbar />
      <PageHeader
        title="Why SkillSnap"
        subtitle="At SkillSnap, we don't just build products — we build a team that believes in learning, growing, and making real impact every day."
      />
      <StrugglingSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <DifferentiationSection />
      <TrustSection />
      <Footer />
    </div>
  );
};

export default WhySkillSnapPage;