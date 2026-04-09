"use client";

import React from "react";

interface BlogPostContentProps {
  title: string;
  content: string;
}

export default function BlogPostContent({ content }: BlogPostContentProps) {
  return (
    <div
      className="
        prose prose-base max-w-none
        prose-headings:text-[#262626] prose-headings:font-bold prose-headings:leading-snug
        prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
        prose-p:text-[#474967] prose-p:leading-7
        prose-li:text-[#474967] prose-li:leading-7
        prose-blockquote:border-l-4 prose-blockquote:border-[#FE6006]
        prose-blockquote:text-[#474967] prose-blockquote:italic
        prose-img:rounded-2xl prose-img:w-full prose-img:object-cover
        prose-a:text-[#FE6006] prose-a:underline
        prose-strong:text-[#262626]
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}