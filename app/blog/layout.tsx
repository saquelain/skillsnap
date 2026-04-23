import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}