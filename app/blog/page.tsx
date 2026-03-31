"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogHero from "@/components/blog/BlogListingHero";
import BlogListingSection from "@/components/blog/BlogListingSection";
import ContactSection from "@/components/shared/ContactSection";

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogHero
        title="Skillsnap Blogs"
        description="Anyone who isn't embarrassed of who they were last year probably isn't learning enough."
        />
      <BlogListingSection />
      <ContactSection 
        bgColor="bg-gray-100"
        />

      <Footer />
    </>

  );
}