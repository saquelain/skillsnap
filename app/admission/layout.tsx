import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: "Student Admission Form - Enroll Now | SkillSnap Learning",
  description: "Enroll your child in SkillSnap Learning's comprehensive program for Class 6-10. Get 50% off - ₹23,999 only. Academics + Coding + Future Skills. Apply now!",
  keywords: [
    "skillsnap admission",
    "online classes enrollment",
    "class 6 admission",
    "class 7 admission",
    "class 8 admission",
    "class 9 admission",
    "class 10 admission",
    "online tuition enrollment",
    "coding classes admission"
  ],
  alternates: {
    canonical: 'https://www.skillsnaplearning.com/admission',
  },
  openGraph: {
    title: 'Enroll Now - Student Admission | SkillSnap Learning',
    description: 'Join SkillSnap Learning for Class 6-10. Special offer: ₹23,999 (50% off). Academics + Coding + Future Skills.',
    url: 'https://www.skillsnaplearning.com/admission',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SkillSnap Learning Admission',
      },
    ],
  },
};

export default function AdmissionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Razorpay Checkout Script */}
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />
      {children}
    </>
  );
}