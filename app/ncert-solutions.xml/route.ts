const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const revalidate = 3600;

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';
  const entries: string[] = [];

  try {
    const res = await fetch(
      `${API_URL}/resource-pages?section=ncert&isPublished=true&limit=5000`,
      { next: { revalidate: 3600 } }
    );
    const data = await res.json();
    const pages: { slug: string; updatedAt: string }[] =
      data?.data?.pages ?? data?.data?.resourcePages ?? [];

    for (const page of pages) {
      entries.push(`  <url>
    <loc>${base}/${page.slug}</loc>
    <lastmod>${new Date(page.updatedAt).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
    }
  } catch (e) {
    console.error('[ncert-solutions.xml] Failed to fetch pages:', e);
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