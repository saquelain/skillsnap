import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CBSE Board Online Classes & Foundation Courses | NCERT Solutions',
  description:
    'Join CBSE Board online classes with expert foundation courses and complete NCERT solutions. Ideal for Classes 6–10 to build strong concepts.',
  keywords: [
    'CBSE Board Online Classes',
    'Online Foundation Courses',
    'NCERT Solutions for CBSE Board',
  ],
  alternates: {
    canonical: 'https://www.skillsnaplearning.com/students',
  },
};

export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "SkillSnap Learning",
            "url": "https://www.skillsnaplearning.com/students",
            "description": "CBSE Board online classes with foundation courses and NCERT solutions for Classes 6–10.",
            "teaches": [
              "CBSE Board Online Classes",
              "Online Foundation Courses",
              "NCERT Solutions for CBSE Board"
            ]
          }),
        }}
      />
      {children}
    </>
  );
}