import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CBSE Online Courses for Classes 6–10 | NCERT CBSE Courses',
  description:
    'Enroll in CBSE online courses for Classes 6 to 10 with NCERT online courses. Expert teachers, strong basics, and exam-focused learning.',
  keywords: [
    'CBSE online courses',
    'NCERT online courses',
    'CBSE Courses',
  ],
  alternates: {
    canonical: 'https://www.skillsnaplearning.com/courses',
  },
};

export default function CoursesLayout({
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
            "@type": "Course",
            "name": "CBSE Online Courses for Classes 6–10",
            "description": "CBSE online courses based on NCERT for Classes 6 to 10. Expert teachers, strong basics, and exam-focused learning.",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "SkillSnap Learning",
              "url": "https://www.skillsnaplearning.com"
            },
            "url": "https://www.skillsnaplearning.com/courses",
            "teaches": [
              "CBSE Board Online Classes",
              "NCERT Online Courses",
              "Foundation Courses for Classes 6-10"
            ],
            "educationalLevel": "Classes 6 to 10"
          }),
        }}
      />
      {children}
    </>
  );
}