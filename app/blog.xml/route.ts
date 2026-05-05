const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const revalidate = 3600;

function urlEntry(loc: string, lastmod: string, changefreq: string, priority: string) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';
  const entries: string[] = [];

  try {
    const res = await fetch(`${API_URL}/blogs?isPublished=true&limit=5000`, {
      cache: 'no-store',  // ← always fetch fresh from your API
    });
    const data = await res.json();
    const blogs: { slug: string; updatedAt: string }[] = data?.data?.blogs ?? [];

    for (const blog of blogs) {
      entries.push(urlEntry(
        `${base}/blog/${blog.slug}`,
        new Date(blog.updatedAt).toISOString(),
        'weekly',
        '0.7'
      ));
    }
  } catch (e) {
    console.error('[blog.xml] Failed to fetch blogs:', e);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}