import { Metadata } from "next";

export const metadata: Metadata = {
  title: "News | SkillSnap Learning",
  description: "Latest news and updates from SkillSnap Learning.",
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}