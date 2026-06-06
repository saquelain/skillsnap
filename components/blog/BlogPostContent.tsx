"use client";

import React, { useEffect, useRef } from "react";

interface BlogPostContentProps {
  title: string;
  content: string;
}

export default function BlogPostContent({ content }: BlogPostContentProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // When a collapsible PDF is expanded ("Show"), smooth-scroll it into the
  // centre of the viewport so the reader lands on the document.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const panels = Array.from(
      root.querySelectorAll<HTMLDetailsElement>("details.pdf-embed")
    );

    const cleanups = panels.map((panel) => {
      const onToggle = () => {
        if (panel.open) {
          panel.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };
      panel.addEventListener("toggle", onToggle);

      // The Download / Open buttons live inside <summary>, which toggles the panel
      // on any click. Stop those clicks from collapsing/expanding the viewer.
      // (Download itself works natively via the same-origin /api/blog-pdf proxy.)
      const actions = Array.from(
        panel.querySelectorAll<HTMLAnchorElement>("a.pdf-embed__noToggle")
      );
      const stop = (e: Event) => e.stopPropagation();
      actions.forEach((a) => a.addEventListener("click", stop));

      return () => {
        panel.removeEventListener("toggle", onToggle);
        actions.forEach((a) => a.removeEventListener("click", stop));
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [content]);

  return (
    <div
      ref={rootRef}
      className="
        prose prose-base max-w-none
        prose-headings:text-[#262626] prose-headings:font-bold prose-headings:leading-snug
        prose-headings:mt-5 prose-headings:mb-0.5
        prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
        prose-h4:text-lg prose-h4:font-semibold prose-h4:text-[#262626]
        prose-p:text-[#474967] prose-p:leading-7 prose-p:my-1.5
        prose-li:text-[#474967] prose-li:leading-7
        prose-blockquote:border-l-4 prose-blockquote:border-[#FE6006]
        prose-blockquote:text-[#474967] prose-blockquote:italic
        prose-img:rounded-2xl prose-img:w-full prose-img:object-cover
        prose-a:text-[#FE6006] prose-a:underline
        [&_strong_a]:text-[#FE6006]
        prose-strong:text-[#262626]
        [&_pre]:max-w-full [&_pre]:overflow-x-auto
        [&_colgroup]:hidden
        [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto
        [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:mt-2 [&_table]:mb-4
        [&_table]:rounded-xl [&_table]:overflow-hidden [&_table]:border [&_table]:border-gray-100 [&_table]:shadow-sm
        [&_th]:bg-[#E3F4FA] [&_th]:px-4 [&_th]:py-2.5 [&_th]:font-semibold [&_th]:text-[#262626] [&_th]:text-left
        [&_td]:px-4 [&_td]:py-2.5 [&_td]:text-[#474967] [&_td]:border-t [&_td]:border-gray-100
        [&_tbody_tr:nth-child(even)]:bg-gray-50
        [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-[#EAF7FB]
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}