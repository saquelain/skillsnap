import { MetadataRoute } from 'next'

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    {
      url: 'https://www.skillsnaplearning.com/blog',
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
  ];

  // Class pages
  const classNumbers = ['6', '7', '8', '9', '10'];
  const classRoutes = classNumbers.map((classNum) => ({
    url: `https://www.skillsnaplearning.com/classes/class-${classNum}-cbse-online-tuition`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Fetch all published blogs dynamically
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(`${API_URL}/blogs?isPublished=true&limit=1000`, {
      next: { revalidate: 3600 }, // refresh every hour
    });
    const data = await res.json();
    const blogs = data?.data?.blogs ?? [];

    blogRoutes = blogs.map((blog: { slug: string; updatedAt: string }) => ({
      url: `https://www.skillsnaplearning.com/blog/${blog.slug}`,
      lastModified: new Date(blog.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error('Failed to fetch blogs for sitemap:', e);
  }

  // Fetch all published news dynamically
  let newsRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(`${API_URL}/news?isPublished=true&limit=1000`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    const news = data?.data?.news ?? [];

    newsRoutes = news.map((item: { slug: string; updatedAt: string }) => ({
      url: `https://www.skillsnaplearning.com/news/${item.slug}`,
      lastModified: new Date(item.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));
  } catch (e) {
    console.error('Failed to fetch news for sitemap:', e);
  }

  return [...baseRoutes, ...classRoutes, ...blogRoutes, ...newsRoutes];
}