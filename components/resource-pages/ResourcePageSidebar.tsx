import Link from 'next/link';
import React from 'react';

interface Sibling {
  slug: string;
  title: string;
}

interface ResourcePageSidebarProps {
  siblings: Sibling[];
  currentSlug: string;
}

export default function ResourcePageSidebar({
  siblings,
  currentSlug,
}: ResourcePageSidebarProps) {
  if (siblings.length === 0) return null;

  const posts = siblings.slice(0, 6);

  return (
    <aside className="w-full lg:w-[300px] xl:w-[320px] shrink-0 lg:sticky lg:top-10 self-start flex flex-col gap-8">
      <div className="flex flex-col gap-0">
        <h3
          className="text-[#042F87] text-xl font-bold pb-3"
          style={{ borderBottom: "2px solid #042F87" }}
        >
          Related Posts
        </h3>
        <div className="flex flex-col">
          {posts.map((sibling, i) => {
            const isActive = sibling.slug === currentSlug;
            return (
              <React.Fragment key={sibling.slug}>
                <Link
                  href={`/${sibling.slug}`}
                  className={`text-sm font-medium leading-snug transition-colors py-4 ${
                    isActive
                      ? "text-[#042F87] font-semibold"
                      : "text-[#262626] hover:text-[#042F87]"
                  }`}
                >
                  {sibling.title}
                </Link>
                {i < posts.length - 1 && (
                  <hr className="border-[#E2E0E5]" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </aside>
  );
}