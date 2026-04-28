import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Students | SkillSnap Learning",
  description:
    "Learn smarter, not harder. SkillSnap offers structured CBSE video lessons, topic-wise practice, and chapter-by-chapter progress tracking for Class 6–10 students.",
  keywords: [
    "cbse online tuition class 6 to 10",
    "online classes for students india",
    "skillsnap students",
    "cbse video lessons",
    "chapter wise practice cbse",
    "online tuition delhi",
  ],
  openGraph: {
    title: "For Students | SkillSnap Learning",
    description:
      "Structured CBSE learning for Class 6–10 — clear video lessons, topic-wise practice, and real progress tracking. Study with SkillSnap.",
    url: "https://www.skillsnaplearning.com/students",
    siteName: "SkillSnap Learning",
    type: "website",
  },
  alternates: { canonical: 'https://www.skillsnaplearning.com/students' },
};

export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}