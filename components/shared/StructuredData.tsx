// components/StructuredData.tsx
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "SkillSnap Learning",
    "url": "https://www.skillsnaplearning.com",
    "logo": "https://www.skillsnaplearning.com/skillsnaplogotransparent.png",
    "image": "https://www.skillsnaplearning.com/skillsnaplogotransparent.png",
    "description": "Unlock your full potential with SkillSnap Learning! Expert guidance for K-10, coding, CBSE exams. Start your journey to success today.",
    "email": "info@skillsnaplearning.com",
    "telephone": "9217374255",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "218-219, Tower-A, Spaze Edge",
      "addressLocality": "Sector 47 Gurugram",
      "addressRegion": "Haryana",
      "postalCode": "122018",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9217374255",
      "contactType": "customer service",
      "email": "info@skillsnaplearning.com"
    },
    "founder": {
      "@type": "Person",
      "name": "SkillSnap Learning",
      "url": "https://www.skillsnaplearning.com",
      "jobTitle": "Education",
      "brand": {
        "@type": "Brand",
        "slogan": "Academics that matters, skills that last",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.skillsnaplearning.com/favicon.ico",
          "height": "32",
          "width": "32"
        }
      }
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61586000617763",
      "https://www.instagram.com/skillsnaplearning",
      "https://www.linkedin.com/company/110972038",
      "https://www.youtube.com/channel/UCgdNjvZRmcMK5dgc0sv6Q-w"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CourseSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Class 6-10 Academic + Coding Program",
    "description": "Comprehensive online learning combining school academics with future tech skills",
    "provider": {
      "@type": "Organization",
      "name": "SkillSnap Learning",
      "sameAs": "https://www.skillsnaplearning.com"
    },
    "educationalLevel": "Secondary Education",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Skillsnap Learning",
    "url": "https://www.skillsnaplearning.com/"
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function SoftwareApplicationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Skillsnap Learning - Learning App",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Android",
    "fileSize": "130M",
    "offers": {
      "@type": "Offer",
      "price": "1",
      "priceCurrency": "INR"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.2",
      "ratingCount": "1200",
      "reviewCount": "2500",
      "bestRating": "4.5",
      "worstRating": "1"
    }
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which EdTech company is growing fastest in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Skillsnap is among India's fastest-growing EdTech companies, recognized for its superior educational resources, dedicated student support, and innovative learning methodologies."
        }
      }
      // add more Q&As here later
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}