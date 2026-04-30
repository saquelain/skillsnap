import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

// Sections

// Icons
import {
  Palette,
  Globe,
  Database,
  Mail,
  Terminal,
  BookOpen,
  Briefcase,
} from "lucide-react";

import studentImg from "@/public/assets/coding/web-development-student.jpg";
import { LearningSection } from "@/components/coding/LearningSection";
import  ToolsSection from "@/components/coding/ToolsSection";
import WhyProgramSection from "@/components/coding/WhyProgramSection";
import ScheduleSection  from "@/components/coding/ScheduleSection";
import  OpportunitiesSection  from "@/components/coding/OpportunitiesSection";
import  HowItWorksSection  from "@/components/coding/HowItWorksSection";

const CodingCoursePage = () => {
  const learningItems = [
    {
      title: "Digital Foundations",
      desc: "Understand basics & tools",
      type: "graduation",
    },
    {
      title: "Programming Core",
      desc: "Learn HTML, CSS, JS",
      type: "code",
    },
    {
      title: "CMS Mastery",
      desc: "WordPress & Shopify",
      type: "globe",
    },
    {
      title: "Real Projects",
      desc: "Build real websites",
      type: "laptop",
    },
    {
      title: "Advanced Development",
      desc: "APIs & deployment",
      type: "stack",
    },
  ];

  const tools = [
    {
      icon: <Palette size={20} />,
      title: "Photoshop Access",
      desc: "Edit and design like a pro",
    },
    {
      icon: <Palette size={20} />,
      title: "Canva Pro",
      desc: "Create stunning visuals easily",
    },
    {
      icon: <Globe size={20} />,
      title: "Free Domain",
      desc: "Launch your own website",
    },
    {
      icon: <Database size={20} />,
      title: "Free Hosting",
      desc: "Practice real deployment",
    },
    {
      icon: <Mail size={20} />,
      title: "Email Setup",
      desc: "Professional communication",
    },
    {
      icon: <Terminal size={20} />,
      title: "Dev Tools",
      desc: "Work with industry tools",
    },
    {
      icon: <BookOpen size={20} />,
      title: "Recorded Access",
      desc: "Revise anytime",
    },
    {
      icon: <Briefcase size={20} />,
      title: "Portfolio Guidance",
      desc: "Build job-ready portfolio",
    },
  ];

  const benefits = [
    "Build real websites from scratch",
    "Learn frontend + backend together",
    "Launch your own e-commerce store",
    "Freelancing & career guidance included",
    "Create a professional portfolio",
  ];

  const schedules = [
    {
      type: "Best for students",
      batch: "Weekday Batch",
      time: "1 Hour/Day",
      days: "Monday - Friday",
    },
    {
      type: "Ideal for working professionals",
      batch: "Weekend Batch",
      time: "2.5 Hour/Day",
      days: "Saturday - Sunday",
      isProfessional: true,
    },
  ];

  const opportunities = [
    {
      role: "Frontend Developer",
      salary: "₹3-6 LPA",
      desc: "Build UI interfaces",
    },
    {
      role: "Backend Developer",
      salary: "₹4-8 LPA",
      desc: "Create server systems",
    },
    {
      role: "Freelance Web Developer",
      salary: "₹20K-1L/month",
      desc: "Work independently",
    },
    {
      role: "WordPress Developer",
      salary: "₹3-5 LPA",
      desc: "Master CMS development",
    },
    {
      role: "UI/UX Designer",
      salary: "₹3-7 LPA",
      desc: "Design experiences",
    },
    {
      role: "Digital Product Creator",
      salary: "₹30K-2L/month",
      desc: "Build digital assets",
    },
  ];

  const steps = [
    { n: "1", t: "Join the program", d: "Enroll and get started" },
    { n: "2", t: "Attend live sessions", d: "Learn with experts" },
    { n: "3", t: "Build real projects", d: "Apply your skills" },
    { n: "4", t: "Get certified", d: "Launch your career" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 overflow-x-hidden">
      <Navbar />

      <LearningSection items={learningItems} />

      <ToolsSection tools={tools} />

      <WhyProgramSection
        benefits={benefits}
        image={studentImg}
      />

      <ScheduleSection schedules={schedules} />

      <OpportunitiesSection opportunities={opportunities} />

      <HowItWorksSection steps={steps} />

      <Footer />
    </div>
  );
};

export default CodingCoursePage;