"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ContactHero from "@/components/contact/ContactHero";
import StudentsQuickAccess from "@/components/students/StudentsQuickAccess";
import StudentsBuiltForYou from "@/components/students/StudentsBuiltForYou";
import StudentsFeatures from "@/components/students/StudentsFeatures";
import StudentsLearningJourney from "@/components/students/StudentsLearningJourney";
import FounderSection from "@/components/shared/FounderSection";
import StudentCTA from "@/components/students/StudentCTA";

export default function StudentsPage() {
  return (
    <>
      <Navbar />
      <ContactHero
        title="Student's Corner"
        description="Notes, videos, practice, and tests—all in one place to help you learn faster and perform better in exams."
      />
      <StudentsQuickAccess />
      <StudentsBuiltForYou />
      <StudentsFeatures />
      <StudentsLearningJourney />
      <FounderSection />
      <StudentCTA />
      <Footer />
    </>
  );
}