"use client";

import React from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/shared/Footer";
import CourseListingSection, {
  type Course,
} from "@/components/courses/CourseListingSection";

/* ── Per-class config ─────────────────────────────────────────── */
const CLASS_DATA: Record<
  string,
  { label: string; classLabel: string; bannerImage: string; courses: Course[] }
> = {
  "cbse-class-6": {
    label: "CBSE Class 6",
    classLabel: "CBSE CLASS 6",
    bannerImage: "/assets/courses/cbse-class-6-banner.jpg",
    courses: [
      {
        id: "c6-all-core",
        title: "CBSE Class 6 | Future for Learning | 2026–27",
        description: "Covers all subjects with structured learning, tests & doubt solving",
        subject: "All Subjects",
        subjectLabel: "Math, English, Science & Social Science",
        price: 11999,
        originalPrice: 19999,
        badge: "CORE",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "complete-class-6-program-core",
      },
      {
        id: "c6-all-achiever",
        title: "CBSE Class 6 | Future for Learning | 2026–27",
        description: "Covers all subjects with structured learning, tests & doubt solving",
        subject: "All Subjects",
        subjectLabel: "Math, English, Science & Social Science",
        price: 22999,
        originalPrice: 44999,
        badge: "ACHIEVER",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "complete-class-6-program-achiever",
      },
      {
        id: "c6-all-future-plus",
        title: "CBSE Class 6 | Future for Learning | 2026–27",
        description: "Covers all subjects with structured learning, tests & doubt solving",
        subject: "All Subjects",
        subjectLabel: "Math, English, Science & Social Science",
        price: 31999,
        originalPrice: 59999,
        badge: "FUTURE PLUS",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "complete-class-6-program-future-plus",
      },
    ],
  },
  "cbse-class-7": {
    label: "CBSE Class 7",
    classLabel: "CBSE CLASS 7",
    bannerImage: "/assets/courses/cbse-class-7-banner.jpg",
    courses: [], // populate similarly
  },
  "cbse-class-8": {
    label: "CBSE Class 8",
    classLabel: "CBSE CLASS 8",
    bannerImage: "/assets/courses/cbse-class-8-banner.jpg",
    courses: [],
  },
  "cbse-class-9": {
    label: "CBSE Class 9",
    classLabel: "CBSE CLASS 9",
    bannerImage: "/assets/courses/cbse-class-9-banner.jpg",
    courses: [],
  },
  "cbse-class-10": {
    label: "CBSE Class 10",
    classLabel: "CBSE CLASS 10",
    bannerImage: "/assets/courses/cbse-class-10-banner.jpg",
    courses: [],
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

      <CourseListingSection
        classLabel={data.classLabel}
        courses={data.courses}
        onViewDetails={(course) => {
          // Navigate to course detail page
          window.location.href = `/courses/${slug}/${course.slug}`;
        }}
        onEnroll={(course) => {
          // Navigate to enrollment / checkout
          window.location.href = `/enroll/${course.slug}`;
        }}
      />

      <Footer />
    </>
  );
}