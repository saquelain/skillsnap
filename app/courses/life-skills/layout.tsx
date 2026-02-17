import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Life Skills & Personality Development Courses for Class 6–10',
  description:
    'Life skills courses for Class 6 to 10 with personality development and communication skills training. Build confidence, leadership, and clarity.',
  keywords: [
    'life skills courses',
    'Personality development for kids',
    'Communication Skills course for kids',
  ],
  alternates: {
    canonical: 'https://www.skillsnaplearning.com/courses/life-skills',
  },
};

export default function LifeSkillsLayout({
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
            "name": "Life Skills & Personality Development for Class 6–10",
            "description": "Life skills courses for Class 6 to 10 with personality development and communication skills training. Build confidence, leadership, and clarity.",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "SkillSnap Learning",
              "url": "https://www.skillsnaplearning.com"
            },
            "url": "https://www.skillsnaplearning.com/courses/life-skills",
            "teaches": [
              "Life Skills",
              "Personality Development for Kids",
              "Communication Skills for Kids",
              "Leadership Skills",
              "Financial Literacy for Students"
            ],
            "educationalLevel": "Classes 6 to 10"
          }),
        }}
      />
      {children}
    </>
  );
}