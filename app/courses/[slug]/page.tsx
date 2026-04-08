import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/shared/Footer";
import CourseListingSection from "@/components/courses/CourseListingSection";
import { getCoursesByClass } from "@/lib/api";

// Map URL slug → class number + banner image
const CLASS_CONFIG: Record<string, { cls: string; classLabel: string; bannerImage: string }> = {
  "cbse-class-6":  { cls: "6",  classLabel: "CBSE CLASS 6",  bannerImage: "/assets/courses/cbse-class-6-banner.jpg"  },
  "cbse-class-7":  { cls: "7",  classLabel: "CBSE CLASS 7",  bannerImage: "/assets/courses/cbse-class-7-banner.jpg"  },
  "cbse-class-8":  { cls: "8",  classLabel: "CBSE CLASS 8",  bannerImage: "/assets/courses/cbse-class-8-banner.jpg"  },
  "cbse-class-9":  { cls: "9",  classLabel: "CBSE CLASS 9",  bannerImage: "/assets/courses/cbse-class-9-banner.jpg"  },
  "cbse-class-10": { cls: "10", classLabel: "CBSE CLASS 10", bannerImage: "/assets/courses/cbse-class-10-banner.jpg" },
};

// Map planType → badge label
const PLAN_BADGE: Record<string, "CORE" | "ACHIEVER" | "FUTURE PLUS"> = {
  core: "CORE",
  achiever: "ACHIEVER",
  "future-plus": "FUTURE PLUS",
};

export default async function ClassCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = CLASS_CONFIG[slug];

  if (!config) notFound();

  let courses: any[] = [];

  try {
    const data = await getCoursesByClass(config.cls);
    courses = data ?? [];
  } catch (error) {
    console.error("Failed to fetch courses:", error);
  }

  // Map API course shape → CourseListingSection Course shape
  const mappedCourses = courses.map((course: any) => ({
    id: course._id,
    title: course.title,
    description: course.tagline ?? "",
    subject: "All Subjects",
    subjectLabel: course.subjectTags.join(", "),
    price: course.price,
    originalPrice: course.originalPrice,
    badge: PLAN_BADGE[course.planType],
    image: course.coverImage ?? "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: course.slug,
  }));

  return (
    <>
      <Navbar />
      <HeroSection bannerImage={config.bannerImage} hideFeatureCard />
      <CourseListingSection
        classLabel={config.classLabel}
        courses={mappedCourses}
        classSlug={slug}
      />
      <Footer />
    </>
  );
}