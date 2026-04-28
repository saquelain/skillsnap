import { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhySkillSnap | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
  alternates: { canonical: 'https://www.skillsnaplearning.com/whyskillsnap' },
};

export default function WhySkillSnapLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}