interface ResourcePageStructuredDataProps {
  title: string;
  slug: string;
  description: string;
  updatedAt?: string;
  section: string;
  faqs?: { question: string; answer: string }[];
  faqsTitle?: string;
}

const SECTION_LABELS: Record<string, string> = {
  cbse:      'CBSE',
  ncert:     'NCERT',
  mcqs:      'MCQs',
  worksheet: 'Worksheet',
  english:   'English',
};

export default function ResourcePageStructuredData({
  title,
  slug,
  description,
  updatedAt,
  section,
  faqs = [],
  faqsTitle,
}: ResourcePageStructuredDataProps) {
  const siteUrl = 'https://www.skillsnaplearning.com';
  const pageUrl = `${siteUrl}/${slug}`;
  const sectionLabel = SECTION_LABELS[section] ?? section;
  const sectionUrl = `${siteUrl}/${slug.split('/')[0]}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: pageUrl,
    ...(updatedAt && { dateModified: updatedAt }),
    author: {
      '@type': 'Organization',
      name: 'SkillSnap Learning',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SkillSnap Learning',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/skillsnap-logo.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  };

  const slugParts = slug.split('/');
  const breadcrumbItems = [
    { name: 'Home', item: siteUrl },
    { name: sectionLabel, item: sectionUrl },
    ...slugParts.slice(1).map((part, i) => ({
      name: part.replace(/-/g, ' '),
      item: `${siteUrl}/${slugParts.slice(0, i + 2).join('/')}`,
    })),
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}