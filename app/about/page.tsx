"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AboutHero from "@/components/about/AboutHero";
import AboutWhoWeAre from "@/components/about/AboutWhoWeAre";
import AboutWhatWeOffer from "@/components/about/AboutWhatWeOffer";
import AboutWhySkillSnap from "@/components/about/AboutWhySkillSnap";
import AboutCommitment from "@/components/about/AboutCommitment";
import FounderSection from "@/components/shared/FounderSection";
import ContactSection from "@/components/shared/ContactSection";
import { OrganizationSchema } from '@/components/shared/StructuredData';


export default function AboutPage() {
  return (
    <>

      <OrganizationSchema />
      <Navbar />
      <AboutHero
        title="About Us"
        description="We’re building a smarter way for students to learn — structured, engaging, and designed for real academic results."
        />
      <AboutWhoWeAre />
      <AboutWhatWeOffer />
      <AboutWhySkillSnap />
      <AboutCommitment />
      <FounderSection />
      <ContactSection />
      <Footer />
    </>
  );
}