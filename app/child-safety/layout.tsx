import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Child Safety | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function ChildSafetyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}