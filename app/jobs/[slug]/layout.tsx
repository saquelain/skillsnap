import { Metadata } from "next";

export const metadata: Metadata = {
  title: "JobDetail | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function JobDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}