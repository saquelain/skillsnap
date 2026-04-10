"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ParentsWhoWeAre from "@/components/parents/ParentsWhoWeAre";
import ParentsWhatWeOffer from "@/components/parents/ParentsWhatWeOffer";
import ParentsHowItWorks from "@/components/parents/ParentsHowItWorks";
import ParentsRealGrowth from "@/components/parents/ParentsRealGrowth";
import ParentsBeyondClassroom from "@/components/parents/ParentsBeyondClassroom";
import ParentsCTA from "@/components/parents/ParentsCTA";

export default function ParentsPage() {
  return (
    <>
      <Navbar />
      <ContactHero
        title="Parent's Corner"
        description="Your Child Deserves More Than Just Marks With SkillSnap, you don't just track progress — you understand it, guide it, and improve it."
      />
      <ParentsWhoWeAre />
      <ParentsWhatWeOffer />
      <ParentsHowItWorks />
      <ParentsRealGrowth />
      <ParentsBeyondClassroom />
      <ParentsCTA />
      <Footer />
    </>
  );
}