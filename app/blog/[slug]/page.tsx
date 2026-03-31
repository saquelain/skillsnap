"use client";

import React from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogPostContent from "@/components/blog/BlogPostContent";
import BlogPostSidebar from "@/components/blog/BlogPostSidebar";

const BLOG_CONTENT = {
  title: "School Days Simplified: A Parent's Guide to Education and Fun",
  category: "Parenting & Learning",
  tags: ["Kids Learning", "Online Courses", "Interactive Games", "Creative Workshops", "Educational Apps"],
  blocks: [
    {
      type: "paragraph" as const,
      text: "Education is one of the most significant parts of a child's life, but for parents, navigating this journey can often feel challenging. That's where we come in. This blog is designed to be your trusted guide, offering insights, strategies, and creative ideas to help you turn learning into an enjoyable, enriching experience for your child.",
    },
    {
      type: "bullets" as const,
      items: [
        "Explore fun and educational projects that bring learning into your everyday family routines.",
        "Transform everyday moments into opportunities for fun and educational exploration.",
        "Discover creative ways to incorporate learning into your family's day-to-day activities.",
        "Make learning a joyful part of your family's everyday experiences with fun projects.",
      ],
    },
    {
      type: "heading" as const,
      text: "Easy & Fun Learning for the Whole Family",
    },
    {
      type: "paragraph" as const,
      text: "Navigating the world of education can feel overwhelming for parents, but it doesn't have to be! This blog is your one-stop destination for making learning enjoyable and stress-free for your family.",
    },
    {
      type: "image" as const,
      src: "/blogs/blogImage.png",
      alt: "Kids learning together",
    },
    {
      type: "heading" as const,
      text: "Empowering the Next Generation.",
    },
    {
        type: "numbered" as const,
        items: [
            "Effective Study Strategies. Discover proven techniques to help your child approach schoolwork with confidence and organization.",
            "Fostering Curiosity and Imagination. Encourage your child's natural curiosity and creativity with simple tips that inspire exploration.",
            "Balancing Work and Play. Striking the right balance between academics and fun is key to keeping your child engaged and happy.",
        ],
    },
    {
      type: "paragraph" as const,
      text: "This blog is your ultimate guide to making learning a stress-free and enjoyable journey for the entire family. Packed with helpful tips, creative activities, and fun ideas, we bring education to life, ensuring that both parents and kids can explore, grow, and thrive together in an engaging and supportive environment",
    },
  ],
};

const NEWS_ITEMS = [
  {
    title: "CBSE 2026 Exam Pattern Changes You Should Know",
    excerpt: "Major updates in CBSE exam structure for 2026 — what's new and how to prepare smartly.",
    tags: ["Exams", "CBSE"],
    readTime: "4 min read",
    image: "/blogs/blogImage.png",
  },
  {
    title: "Understanding the New Grading System for 2026 CBSE Exams",
    excerpt: "A detailed look at the revamped grading criteria and its implications for students.",
    tags: ["Exams", "CBSE"],
    readTime: "5 min read",
    image: "/blogs/blogImage.png",
  },
  {
    title: "Top Tips for CBSE 2026: Navigating Changes Effectively",
    excerpt: "Strategies to adapt to the latest CBSE exam revisions and excel in your performance.",
    tags: ["Exams", "CBSE"],
    readTime: "6 min read",
    image: "/blogs/blogImage.png",
  },
];

const RELATED_POSTS = [
  {
    slug: "mindfulness-in-education",
    date: "February 20, 2024",
    title: "Mindfulness in Education: A Path to Better Focus",
    excerpt: "Incorporating mindfulness practices into classrooms can help students manage stress and improve concentration.",
    image: "/blogs/blogImage.png",
    linkLabel: "Explore Further",
  },
  {
    slug: "rise-of-interactive-learning-tools",
    date: "January 15, 2024",
    title: "The Rise of Interactive Learning Tools",
    excerpt: "With the integration of gamification in education, students are engaged like never before.",
    image: "/blogs/blogImage.png",
    linkLabel: "Explore Further",
  },
];

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <>
    {/* Navbar */}
      <Navbar />
      {/* Blog Post Hero */}
      <BlogPostHero
        title={BLOG_CONTENT.title}
        category={BLOG_CONTENT.category}
        tags={BLOG_CONTENT.tags}
      />
      {/* Main Content */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <BlogPostContent
              title={BLOG_CONTENT.title}
              blocks={BLOG_CONTENT.blocks}
            />
          </div>
          {/* Sidebar */}
          <BlogPostSidebar
            newsItems={NEWS_ITEMS}
            relatedPosts={RELATED_POSTS}
          />
        </div>
      </section>
      {/* Footer */}
      <Footer />
    </>
  );
}