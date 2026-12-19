import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogListingSection from "@/components/blog/BlogListingSection";
import { getBlogsGrouped, getCategories } from "@/lib/api";

export default async function BlogPage() {
  // #region agent log
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:BlogPage',message:'BlogPage start',data:{apiUrlDefined:process.env.NEXT_PUBLIC_API_URL!=null},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:BlogPage',message:'BlogPage start',data:{apiUrlDefined:process.env.NEXT_PUBLIC_API_URL!=null},timestamp:Date.now(),hypothesisId:'A'})+'\n');}catch{}
  // #endregion
  const started = Date.now();
  const [categories, grouped] = await Promise.all([
    getCategories().catch((error) => {
      // #region agent log
      fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:getCategories',message:'getCategories rejected',data:{name:error?.name,message:String(error?.message||error).slice(0,180),elapsedMs:Date.now()-started},timestamp:Date.now(),hypothesisId:'B'})}).catch(()=>{});
      try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:getCategories',message:'getCategories rejected',data:{name:error?.name,message:String(error?.message||error).slice(0,180),elapsedMs:Date.now()-started},timestamp:Date.now(),hypothesisId:'B'})+'\n');}catch{}
      // #endregion
      return [];
    }),
    getBlogsGrouped().catch((error) => {
      // #region agent log
      fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:getBlogsGrouped',message:'getBlogsGrouped rejected',data:{name:error?.name,message:String(error?.message||error).slice(0,180),elapsedMs:Date.now()-started},timestamp:Date.now(),hypothesisId:'B'})}).catch(()=>{});
      try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:getBlogsGrouped',message:'getBlogsGrouped rejected',data:{name:error?.name,message:String(error?.message||error).slice(0,180),elapsedMs:Date.now()-started},timestamp:Date.now(),hypothesisId:'B'})+'\n');}catch{}
      // #endregion
      return [];
    }),
  ]);
  // #region agent log
  fetch('http://127.0.0.1:7289/ingest/c6eedd87-797f-4212-9c80-37b16e0a6024',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'b2d545'},body:JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:BlogPage',message:'BlogPage data ready',data:{elapsedMs:Date.now()-started,categories:Array.isArray(categories)?categories.length:typeof categories,groups:Array.isArray(grouped)?grouped.length:typeof grouped},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
  try{require('fs').appendFileSync('/Users/saquelain/projects/ss3/.cursor/debug-b2d545.log',JSON.stringify({sessionId:'b2d545',location:'app/blog/page.tsx:BlogPage',message:'BlogPage data ready',data:{elapsedMs:Date.now()-started,categories:Array.isArray(categories)?categories.length:typeof categories,groups:Array.isArray(grouped)?grouped.length:typeof grouped},timestamp:Date.now(),hypothesisId:'C'})+'\n');}catch{}
  // #endregion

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