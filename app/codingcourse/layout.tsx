import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Course | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function CodingCourseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}