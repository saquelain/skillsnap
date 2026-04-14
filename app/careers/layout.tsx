import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}