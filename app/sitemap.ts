import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Base routes
  const baseRoutes = [
    {
      url: 'https://www.skillsnaplearning.com',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: 'https://www.skillsnaplearning.com/admission',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: 'https://www.skillsnaplearning.com/students',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: 'https://www.skillsnaplearning.com/parents',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: 'https://www.skillsnaplearning.com/privacy-policy',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: 'https://www.skillsnaplearning.com/terms-of-use',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: 'https://www.skillsnaplearning.com/webinar',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: 'https://www.skillsnaplearning.com/courses/coding',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ];

  // Generate class pages (Class 6-10)
  const classNumbers = ['6', '7', '8', '9', '10'];
    const classRoutes = classNumbers.map((classNum) => ({
    url: `https://www.skillsnaplearning.com/classes/class-${classNum}-cbse-online-tuition`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...baseRoutes, ...classRoutes];
}