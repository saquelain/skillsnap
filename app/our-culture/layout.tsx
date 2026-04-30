import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Culture | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function OurCulture({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}