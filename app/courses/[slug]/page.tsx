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
        title: "Complete Class 6 Program",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "All Subjects",
        price: 22999,
        badge: "CORE",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "complete-class-6-program-core",
      },
      {
        id: "c6-all-achiever",
        title: "Complete Class 6 Program",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "All Subjects",
        price: 22999,
        badge: "ACHIEVER",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "complete-class-6-program-achiever",
      },
      {
        id: "c6-science",
        title: "Class 6 Science",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "Science",
        price: 22999,
        image: "/assets/courses/class6-all.jpg",
        // image: "/assets/courses/class6-science.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "class-6-science",
      },
      {
        id: "c6-math",
        title: "Class 6 Math",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "Math",
        price: 22999,
        // image: "/assets/courses/class6-math.jpg",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "class-6-math",
      },
      {
        id: "c6-english",
        title: "Class 6 English",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "English",
        price: 22999,
        // image: "/assets/courses/class6-english.jpg",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "class-6-english",
      },
      {
        id: "c6-sst",
        title: "Class 6 Social Science",
        description:
          "Covers all subjects with structured learning, tests & doubt solving",
        subject: "Social Science",
        price: 22999,
        // image: "/assets/courses/class6-sst.jpg",
        image: "/assets/courses/class6-all.jpg",
        facultyAvatar: "/assets/avatars/faculty-default.png",
        sessionCount: 100,
        slug: "class-6-social-science",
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