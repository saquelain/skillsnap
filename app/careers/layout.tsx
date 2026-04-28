import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
  alternates: { canonical: 'https://www.skillsnaplearning.com/careers' },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}