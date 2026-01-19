import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Payment Successful - Admission Confirmed | SkillSnap Learning",
  description: "Your admission to SkillSnap Learning has been confirmed. Welcome to our learning family!",
  robots: {
    index: false,  // Don't index success pages
    follow: false,
  },
};

export default function SuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}