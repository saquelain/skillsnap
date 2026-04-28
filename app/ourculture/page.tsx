import React from "react";

// Shared
import Navbar from "@/components/shared/Navbar";
import PageHeader from "@/components/shared/PageHeader";
import Footer from "@/components/shared/Footer";
import ContactSection from "@/components/shared/ContactSection";
import FounderSection from "@/components/shared/FounderSection";

// Culture Sections
import CultureHero from "@/components/ourculture/CultureHero";
import CultureDefinition from "@/components/ourculture/CultureDefinition";
import CultureValues from "@/components/ourculture/CultureValues";
import CultureCommitment from "@/components/ourculture/CultureCommitment";
import CultureGallery from "@/components/ourculture/CultureGallery";

import Link from "next/link";
import CultureCTA from "@/components/ourculture/CultureCTA";

const SkillSnapCulture = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />

      <PageHeader
        title="Our Culture"
        subtitle="At SkillSnap, we don't just build products—we build a team that believes in learning, growing, and making real impact every day."
      />

      <CultureHero />
      <CultureDefinition />
      <CultureValues />
      <CultureCommitment />
      <FounderSection />
      <CultureGallery />

      {/* CTA */}
      <CultureCTA />

      <ContactSection />
      <Footer />
    </div>
  );
};

export default SkillSnapCulture;
