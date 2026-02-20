import { Metadata } from 'next';
import { getClassSeoData } from '@/app/classes-seo-data';

type Props = {
  params: Promise<{ classNumber: string }>;
};

export function generateStaticParams() {
  return [
    { classNumber: '6' },
    { classNumber: '7' },
    { classNumber: '8' },
    { classNumber: '9' },
    { classNumber: '10' },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { classNumber } = await params;
  
  const classNames: Record<string, string> = {
    '6': 'Class 6',
    '7': 'Class 7',
    '8': 'Class 8',
    '9': 'Class 9',
    '10': 'Class 10',
  };

  const className = classNames[classNumber] || 'Class 6';

  const classMeta: Record<string, { title: string; description: string; keywords: string[] }> = {
    '6': {
      title: 'Complete CBSE & Olympiad Preparation for Class 6 Students',
      description: 'Enroll in CBSE course for Class 6 with online Olympiad coaching and foundation courses. Expert-led class 6 online classes for strong basics.',
      keywords: [
        'CBSE course for class 6',
        'Online Olympiad Coaching for Class 6',
        'olympiad for class 6',
        'class 6 online classes',
        'Foundation Course For Class 6',
      ],
    },
    '7': {
      title: 'CBSE Course for Class 7 with Olympiad & Foundation Course',
      description: 'CBSE course for Class 7 with Olympiad exam preparation, foundation course, and full CBSE class 7 syllabus. Expert-led online classes.',
      keywords: [
        'CBSE course for class 7',
        'olympiad exam for class 7',
        'Class 7 Olympiad',
        'Foundation Course For Class 7',
        'cbse class 7 syllabus',
        'cbse 7th class',
      ],
    },
    '8': {
      title: 'CBSE Course for Class 8 | Online Coaching & Olympiad Prep',
      description: 'CBSE course for Class 8 with online coaching, Olympiad exam prep, and NCERT solutions for Class 8 SST. Learn from expert CBSE teachers.',
      keywords: [
        'Olympiad exam for class 8',
        'best online coaching for class 8 cbse',
        'online coaching for class 8',
        'ncert solutions for class 8 sst',
        'cbse classes near me',
        'cbse 8th class',
      ],
    },
    '9': {
      title: 'CBSE Course for Class 9 | Olympiad & Competitive Exam Prep',
      description: 'CBSE course for Class 9 with Olympiad exams, competitive exam prep, maths Olympiad questions, and full CBSE class 9 syllabus coverage.',
      keywords: [
        'Olympiad exam for class 9',
        'olympiads for class 9',
        'competitive exams for class 9',
        'olympiad books for class 9',
        'CBSE Class 9',
        'cbse class 9 syllabus',
        'maths olympiad questions for class 9',
      ],
    },
    '10': {
      title: 'Olympiad Exams for Class 10 | CBSE Class 10 Preparation',
      description: 'Prepare for Olympiad exams for Class 10 with CBSE syllabus coverage, Olympiad books, maths Olympiad questions, and exam papers.',
      keywords: [
        'olympiads for class 10',
        'CBSE Class 10',
        'olympiad books for class 10',
        'maths olympiad questions for class 10',
        'Olympiad exams for Class 10',
        'important olympiad and exams for class 10',
        'olympiad exam paper for class 10',
      ],
    },
  };

  const meta = classMeta[classNumber] ?? {
    title: `${className} CBSE Online Tuition | Best Online Classes for ${className}`,
    description: `Top-rated ${className} CBSE online tuition with expert teachers. Live interactive classes, coding skills, 24×7 doubt support. Enroll now!`,
    keywords: [
      `class ${classNumber} online tuition`,
      `class ${classNumber} cbse online classes`,
      `cbse class ${classNumber} online tuition`,
    ],
  };

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: `${className} CBSE Online Tuition - SkillSnap Learning`,
      description: `Expert ${className} online classes with live teachers, interactive sessions, and coding skills. Join 10,000+ students excelling in academics.`,
      url: `https://www.skillsnaplearning.com/classes/class-${classNumber}-cbse-online-tuition`,
      siteName: 'SkillSnap Learning',
      type: 'website',
      images: [
        {
          url: 'https://www.skillsnaplearning.com/skillsnaplogotransparent.png',
          width: 1200,
          height: 630,
          alt: `${className} Online Tuition - SkillSnap Learning`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${className} CBSE Online Tuition - SkillSnap Learning`,
      description: `Expert ${className} online classes with live teachers, interactive sessions, and coding skills.`,
      images: ['https://www.skillsnaplearning.com/skillsnaplogotransparent.png'],
    },
    alternates: {
      canonical: `https://www.skillsnaplearning.com/classes/class-${classNumber}-cbse-online-tuition`,
    },
  };
}


export default async function ClassLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ classNumber: string }>;
}) {
  const { classNumber } = await params;
  const resolvedClass = classNumber?.match(/class-(\d+)-/)?.[1] || '6';
  const seoData = getClassSeoData(resolvedClass);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": seoData.faqSchema.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}