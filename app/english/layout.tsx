import { Metadata } from "next";

export const metadata: Metadata = {
  title: "English | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
  alternates: { canonical: 'https://www.skillsnaplearning.com/english' },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}