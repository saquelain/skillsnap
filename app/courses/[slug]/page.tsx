"use client";

import React from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/shared/Footer";

/* ── Per-class config ─────────────────────────────────────────── */
const CLASS_DATA: Record<string, { label: string; bannerImage: string }> = {
  "cbse-class-6": {
    label: "CBSE Class 6",
    bannerImage: "/assets/courses/cbse-class-6-banner.jpg",
  },
  "cbse-class-7": {
    label: "CBSE Class 7",
    bannerImage: "/assets/courses/cbse-class-7-banner.jpg",
  },
  "cbse-class-8": {
    label: "CBSE Class 8",
    bannerImage: "/assets/courses/cbse-class-8-banner.jpg",
  },
  "cbse-class-9": {
    label: "CBSE Class 9",
    bannerImage: "/assets/courses/cbse-class-9-banner.jpg",
  },
  "cbse-class-10": {
    label: "CBSE Class 10",
    bannerImage: "/assets/courses/cbse-class-10-banner.jpg",
  },
};

export default function ClassCoursePage() {
  const { slug } = useParams<{ slug: string }>();
  const data = CLASS_DATA[slug];

  if (!data) return null;

  return (
    <>
      <Navbar />
      <HeroSection bannerImage={data.bannerImage} hideFeatureCard />
      <Footer />
    </>
  );
}
