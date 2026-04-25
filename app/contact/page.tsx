"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import FAQSection from "@/components/shared/FAQSection";
import { OrganizationSchema } from '@/components/shared/StructuredData';

export default function ContactPage() {
  return (
    <>
        <OrganizationSchema />
      <Navbar />
      <ContactHero
        title="Contact Us"
        description="We're building a smarter way for students to learn — structured, engaging, and designed for real academic results."
      />
      <ContactSection />
      <FAQSection />
      <Footer />
    </>
  );
}