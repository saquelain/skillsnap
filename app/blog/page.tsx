import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogListingSection from "@/components/blog/BlogListingSection";
import { getBlogsGrouped, getCategories } from "@/lib/api";

export default async function BlogPage() {
  const [categories, grouped] = await Promise.all([
    getCategories().catch(() => []),
    getBlogsGrouped().catch(() => []),
  ]);

  return (
    <>
      <Navbar />
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-8 pb-2">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <h1 className="text-[#042F87] text-xl font-bold">SkillSnap Blog</h1>
        </div>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-10 py-6">
        <div className="max-w-7xl mx-auto">
          <img
            src="/promo.jpeg"
            alt="SkillSnap – Enroll Now"
            className="w-full h-[120px] sm:h-[160px] object-cover rounded-2xl"
          />
        </div>
      </div>
      {/* Blog listing structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "SkillSnap Blog",
            "url": "https://www.skillsnaplearning.com/blog",
            "description": "Tips, guides and insights for CBSE students and parents.",
            "publisher": {
              "@type": "Organization",
              "name": "SkillSnap Learning",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.skillsnaplearning.com/skillsnap-logo.svg"
              }
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.skillsnaplearning.com" },
                { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.skillsnaplearning.com/blog" }
              ]
            }
          })
        }}
      />
      <BlogListingSection
        categories={categories}
        initialGrouped={grouped}
      />
      <Footer />
    </>
  );
}