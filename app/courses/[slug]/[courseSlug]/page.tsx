"use client";

import React from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import CourseDetailHero from "@/components/courses/CourseDetailHero";
import CourseDetailsSection from "@/components/courses/CourseDetailsSection";
import EmiOptionsSection from "@/components/courses/EmiOptionsSection";
import FAQSection, { type FaqItem } from "@/components/shared/FAQSection";
import { type Course } from "@/components/courses/CourseListingSection";
import BatchScheduleSection from "@/components/courses/BatchScheduleSection";

/* ── Reuse the same course data — single source of truth ─────── */
const ALL_COURSES: Record<string, Course & { detailDescription?: string }> = {
  "complete-class-6-program-core": {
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
  "complete-class-6-program-achiever": {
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
  "complete-class-6-program-future-plus": {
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
};

const COURSE_FAQS: FaqItem[] = [
  {
    question: "Is Skillsnap suitable for my child's grade and level?",
    answer: "Yes. Our learning paths are personalized based on the student's class, learning speed, and understanding level.",
  },
  {
    question: "How is Skillsnap different from tuition or other learning apps?",
    answer: "We combine structured learning, smart practice, and mentorship to ensure real progress — not just video lectures.",
  },
  {
    question: "Will my child get downloadable notes and revision material?",
    answer: "Yes, every concept includes structured notes and revision-ready material your child can download anytime.",
  },
  {
    question: "How do parents track their child's progress?",
    answer: "Parents get real-time insights and progress reports through dedicated dashboards and regular updates.",
  },
  {
    question: "What subjects are covered in the Skillsnap program?",
    answer: "We cover English, Mathematics, Science, and Social Science for Classes 6–10, along with optional Coding.",
  },
  {
    question: "Are there any live sessions or interactive components?",
    answer: "Yes, we offer live doubt-clearing sessions and interactive quizzes alongside recorded lessons.",
  },
  {
    question: "Can parents communicate with instructors directly?",
    answer: "Parents can reach out via our helpdesk and receive regular performance updates through the parent dashboard.",
  },
  {
    question: "Is there a free trial or demo available for new users?",
    answer: "Yes, new users can access a free demo session to explore the platform before enrolling.",
  },
  {
    question: "What age group is Skillsnap designed for?",
    answer: "Skillsnap is designed for students in Classes 6 to 10, typically aged 11–16 years.",
  },
  {
    question: "How does Skillsnap ensure the quality of its content?",
    answer: "All content is developed by subject-matter experts and reviewed regularly to align with the latest CBSE curriculum.",
  },
  {
    question: "What payment options are available for subscriptions?",
    answer: "We accept UPI, credit/debit cards, net banking, and offer no-cost EMI options through leading banks.",
  },
];

export default function CourseDetailPage() {
  const { courseSlug } = useParams<{ slug: string; courseSlug: string }>();
  const course = ALL_COURSES[courseSlug];

  if (!course) return null;

  return (
    <>
      <Navbar />
      <CourseDetailHero
        title={course.title}
        description={course.description}
        thumbnailImage={course.image}
      />
      <CourseDetailsSection
        aboutText="Bright Beginnings, Bold Futures is a thoughtfully designed course aimed at empowering young learners with essential skills and a love for learning. The program blends creativity, problem-solving, and foundational academics to encourage curiosity and confidence in every child. With engaging activities, interactive lessons, and a supportive environment, the course helps children build critical thinking abilities, communication skills, and resilience. Whether it's sparking a passion for discovery or preparing for future challenges, this course ensures every child takes bold steps toward a bright and promising future."
        whatYouLearnIntro="In the Bright Beginnings, Bold Futures course, children will explore a variety of essential skills and concepts, including:"
        whatYouLearnPoints={[
          "Interactive exercises to develop listening, speaking, and teamwork abilities.",
          "Activities that encourage self-expression and boost self-esteem.",
          "Basic math, reading, and writing skills to build a strong learning base.",
          "Strategies to overcome challenges and embrace new experiences.",
        ]}
        whatYouLearnFooter="Education plays a pivotal role in shaping a child's future. For parents, the journey can sometimes feel overwhelming. That's why we're here to help. This blog serves as your reliable companion, providing tips, effective strategies, and innovative ideas to make learning a more enjoyable experience for both you and your child."
        highlightsSubtitle="Bright Beginnings, Bold Futures combines fun learning, skills, confidence and critical thinking, helping children grow and succeed in a positive environment."
        highlightsImage="/assets/courses/course-highlights.jpg"
        highlights={[
          {
            label: "Experienced Educators",
            description: "Guidance from trained professionals who are passionate about nurturing young minds and fostering a love for learning.",
          },
          {
            label: "Child-Centered Approach",
            description: "A focus on each child's individual learning style and pace, ensuring they get the most out of their education.",
          },
          {
            label: "Life Skills Development",
            description: "Lessons that teach valuable skills such as teamwork, resilience, and effective communication.",
          },
        ]}
        highlightsFooter="This course offers a fun and engaging approach to learning, blending essential skills with creative activities. It focuses on building confidence, critical thinking, and life skills, providing a supportive environment where children can thrive while parents enjoy the learning journey together."
        price={course.price}
        originalPrice={course?.originalPrice}
        priceSubtitle="Structured learning that builds consistency, clarity and confidence."
        features={[
          "300+ Concept Video Lectures",
          "Daily MCQ Practice (15 per session)",
          "Complete Chapter Notes (PDF)",
          "Chapter Tests & Monthly Assessments",
          "AI Doubt Solving + Discussion Forum",
          "Smart Timetable & Progress Tracking",
          "Full Academic Year Access",
        ]}
        enrollHref="/admission"
      />
      <BatchScheduleSection
        courseLabel="Skillsnap 6 Course (2026-27)"
        latestBatch="06 Apr 2026"
        nextBatch="Coming Soon"
        subjects={[
          { label: "Maths", href: "#" },
          { label: "English", href: "#" },
          { label: "Science", href: "#" },
          { label: "Social Science", href: "#" },
        ]}
      />
      {/* <EmiOptionsSection enrollHref="/admission" /> */}
      <FAQSection hideImage faqs={COURSE_FAQS} />
      <Footer />
    </>
  );
}
