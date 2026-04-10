import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Parents | SkillSnap Learning",
  description:
    "See exactly how your child is learning. SkillSnap gives parents real-time progress tracking, structured CBSE content, and direct teacher access — so you're always in the loop.",
  keywords: [
    "cbse online classes for parents",
    "parent dashboard skillsnap",
    "track child learning online",
    "cbse class 6 to 10 online tuition",
    "skillsnap parents",
  ],
  openGraph: {
    title: "For Parents | SkillSnap Learning",
    description:
      "Stay on top of your child's learning with SkillSnap — structured CBSE content, live progress reports, and direct teacher connect.",
    url: "https://skillsnaplearning.com/parents",
    siteName: "SkillSnap Learning",
    type: "website",
  },
};

export default function ParentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}