import Link from 'next/link';
import React from 'react';

interface PageLink {
  slug: string;
  title: string;
}

interface ResourcePageSidebarProps {
  links: PageLink[];
  sidebarType: 'children' | 'siblings';
  currentSlug: string;
}

export default function ResourcePageSidebar({
  links = [],
  sidebarType,
  currentSlug,
}: ResourcePageSidebarProps) {
  if (links.length === 0) return null;

  const label = sidebarType === 'children' ? 'In This Section' : 'Related Pages';

  return (
    <aside className="w-full lg:w-[300px] xl:w-[320px] shrink-0 lg:sticky lg:top-10 self-start flex flex-col gap-8">
      <div className="flex flex-col gap-0">
        <h3
          className="text-[#042F87] text-xl font-bold pb-3"
          style={{ borderBottom: "2px solid #042F87" }}
        >
          {label}
        </h3>
        <div className="flex flex-col">
          {links.map((link, i) => {
            const isActive = link.slug === currentSlug;
            return (
              <React.Fragment key={link.slug}>
                <Link
                  href={`/${link.slug}`}
                  className={`text-sm font-medium leading-snug transition-colors py-4 ${
                    isActive
                      ? "text-[#042F87] font-semibold pointer-events-none"
                      : "text-[#262626] hover:text-[#042F87]"
                  }`}
                >
                  {link.title}
                </Link>
                {i < links.length - 1 && (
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