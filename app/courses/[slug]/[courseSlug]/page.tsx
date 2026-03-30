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
    title: "CBSE Class 6 Complete Course (All Subjects) – 2026–27",
    description:
      "Master every subject with a structured daily study schedule, personalized expert guidance, and proven practice methods that boost your learning efficiency.",
    subject: "All Subjects",
    price: 22999,
    badge: "CORE",
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "complete-class-6-program-core",
  },
  "complete-class-6-program-achiever": {
    id: "c6-all-achiever",
    title: "CBSE Class 6 Complete Course (All Subjects) – 2026–27",
    description:
      "Master every subject with a structured daily study schedule, personalized expert guidance, and proven practice methods that boost your learning efficiency.",
    subject: "All Subjects",
    price: 22999,
    badge: "ACHIEVER",
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "complete-class-6-program-achiever",
  },
  "class-6-science": {
    id: "c6-science",
    title: "CBSE Class 6 Science – 2026–27",
    description:
      "Build a strong foundation in Science with concept-first teaching, chapter-wise tests, and expert doubt support.",
    subject: "Science",
    price: 22999,
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "class-6-science",
  },
  "class-6-math": {
    id: "c6-math",
    title: "CBSE Class 6 Mathematics – 2026–27",
    description:
      "Develop strong problem-solving skills with step-by-step lessons, daily practice, and weekly assessments.",
    subject: "Math",
    price: 22999,
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "class-6-math",
  },
  "class-6-english": {
    id: "c6-english",
    title: "CBSE Class 6 English – 2026–27",
    description:
      "Improve reading, writing and grammar skills through structured lessons and interactive exercises.",
    subject: "English",
    price: 22999,
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "class-6-english",
  },
  "class-6-social-science": {
    id: "c6-sst",
    title: "CBSE Class 6 Social Science – 2026–27",
    description:
      "Explore History, Geography and Civics with engaging storytelling, maps and concept-based learning.",
    subject: "Social Science",
    price: 22999,
    image: "/assets/courses/class6-all.jpg",
    facultyAvatar: "/assets/avatars/faculty-default.png",
    sessionCount: 100,
    slug: "class-6-social-science",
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
        priceSubtitle="Navigating the world of education can feel overwhelming for parents, but it doesn't have to be!"
        features={[
          "300+ Video Lessons",
          "100+ Tests",
          "Doubt Support",
          "Performance Reports",
          "12 Months Access",
          "Access from mobile",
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
      <EmiOptionsSection enrollHref="/admission" />
      <FAQSection hideImage faqs={COURSE_FAQS} />
      <Footer />
    </>
  );
}
