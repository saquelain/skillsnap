import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skillsnap Blog | Free Study Tips & Exam Preparation Tips, Motivation Tips, Tricks & Strategies",
  description: "Explore the SkillSnap Learning blog for expert study tips, smart learning strategies, CBSE guidance, and student success insights to improve marks, build concepts, and stay ahead.",
  alternates: {
    canonical: "https://www.skillsnaplearning.com/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}