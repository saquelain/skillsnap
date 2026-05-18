'use client';

import { useEffect, useState } from 'react';

export default function HomeInfoSection() {
  const [homeInfo, setHomeInfo] = useState<{ title: string; content: string } | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/resource-pages/by-slug-internal?slug=home-info`)
      .then(res => res.json())
      .then(data => {
        const page = data?.data?.page ?? data?.data;
        if (page?.content) setHomeInfo(page);
      })
      .catch(() => {});
  }, []);

  if (!homeInfo) return null;

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-14 bg-white">
      <div className="max-w-6xl mx-auto">
        {homeInfo.title && (
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
            {homeInfo.title}
          </h2>
        )}
        <div
          className="prose prose-slate max-w-none text-gray-600"
          dangerouslySetInnerHTML={{ __html: homeInfo.content }}
        />
      </div>
    </section>
  );
}