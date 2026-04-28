import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | SkillSnap Learning",
  description: "Get in touch with SkillSnap Learning. We're here to help students and parents with any queries.",
  alternates: { canonical: 'https://www.skillsnaplearning.com/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}