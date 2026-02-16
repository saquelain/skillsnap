import { Metadata } from 'next';
import { getClassSeoData } from '@/app/classes-seo-data';

type Props = {
  params: Promise<{ classNumber: string }>;
};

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

  return {
    title: `${className} CBSE Online Tuition | Best Online Classes for ${className}`,
    description: `Top-rated ${className} CBSE online tuition with expert teachers. Live interactive classes, coding skills, 24×7 doubt support. 92%+ concept clarity improvement. Enroll now!`,
    keywords: [
      `class ${classNumber} online tuition`,
      `class ${classNumber} cbse online classes`,
      `online tuition for class ${classNumber}`,
      `best online classes class ${classNumber}`,
      `class ${classNumber} online coaching`,
      `cbse class ${classNumber} online tuition`,
      `class ${classNumber} maths online tuition`,
      `class ${classNumber} science online classes`,
      `class ${classNumber} coding classes`,
      `online tuition class ${classNumber} india`,
    ],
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