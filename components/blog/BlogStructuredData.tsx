interface BlogStructuredDataProps {
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string | null;
  publishedAt?: string | null;
  updatedAt?: string;
  authorName: string;
  categoryName: string;
  categorySlug: string;
  faqs: { question: string; answer: string }[];
}

export default function BlogStructuredData({
  title,
  slug,
  excerpt,
  coverImage,
  publishedAt,
  updatedAt,
  authorName,
  categoryName,
  categorySlug,
  faqs,
}: BlogStructuredDataProps) {
  const siteUrl = "https://www.skillsnaplearning.com";
  const blogUrl = `${siteUrl}/blog/${slug}`;

  // 1. BlogPosting Schema
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    url: blogUrl,
    ...(coverImage && {
      image: {
        "@type": "ImageObject",
        url: coverImage,
      },
    }),
    ...(publishedAt && { datePublished: publishedAt }),
    ...(updatedAt && { dateModified: updatedAt }),
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "SkillSnap Learning",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/skillsnap-logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": blogUrl,
    },
  };

  // 2. Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryName,
        item: `${siteUrl}/blog/category/${categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: title,
        item: blogUrl,
      },
    ],
  };

  // 3. FAQ Schema (only if faqs exist)
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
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