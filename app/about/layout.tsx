import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | SkillSnap Learning",
  description: "Learn about SkillSnap Learning — our mission, vision, and the team behind India's leading edtech platform for Class 6-10 students.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
