import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SkillSnap Learning for Parents | Track CBSE & Olympiad Learning Progress',
  description:
    'Discover how SkillSnap helps parents track progress, improve results, and prepare children for CBSE & Olympiad exams with expert online coaching.',
  keywords: [
    'SkillSnap Learning',
    'Olympiad Learning Progress',
  ],
  alternates: {
    canonical: 'https://www.skillsnaplearning.com/parents',
  },
};

export default function ParentsLayout({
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
            "url": "https://www.skillsnaplearning.com/parents",
            "description": "SkillSnap helps parents track progress and prepare children for CBSE & Olympiad exams with expert online coaching.",
            "teaches": [
              "CBSE Board Online Classes",
              "Olympiad Exam Preparation",
              "Foundation Courses for Classes 6-10"
            ]
          }),
        }}
      />
      {children}
    </>
  );
}