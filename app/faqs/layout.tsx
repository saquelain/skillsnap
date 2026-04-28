import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | SkillSnap Learning",
  description: "Tips, guides and insights for students and parents.",
  alternates: { canonical: 'https://www.skillsnaplearning.com/faqs' },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}