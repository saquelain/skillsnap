import React from "react";
import {
  CheckCircle2,
  XCircle,
  BarChart3,
  Brain,
  MousePointer2,
  BookOpen,
  Trophy,
  Users,
  UserPlus,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
  Star,
  Clock,
  Heart,
  Sparkles,
  Target,
  Zap,
  TrendingUp,
} from "lucide-react";

import Navbar from "@/components/shared/Navbar";
import PageHeader from "@/components/shared/PageHeader";
import Footer from "@/components/shared/Footer";

import StrugglingSection from "@/components/why/StrugglingSection";
import { FeaturesSection } from "@/components/why/FeaturesSection";
import { HowItWorksSection } from "@/components/why/HowItWorksSection";
import { StatsSection } from "@/components/why/StatsSection";
import { DifferentiationSection } from "@/components/why/DifferentiationSection";
import { TrustSection } from "@/components/why/TrustSection";

const WhySkillSnapPage = () => {
  // ✅ EXACT SAME DATA (NO MISS)

  const challenges = [
    {
      text: "Lack of engagement in studies",
      icon: <Zap size={16} className="text-red-400" />,
    },
    {
      text: "No clear progress tracking",
      icon: <BarChart3 size={16} className="text-red-400" />,
    },
    {
      text: "Overwhelming study materials",
      icon: <BookOpen size={16} className="text-red-400" />,
    },
    {
      text: "No personalized learning path",
      icon: <Target size={16} className="text-red-400" />,
    },
  ];

  const solutions = [
    {
      text: "Interactive and fun learning modules",
      icon: <Sparkles size={16} className="text-indigo-400" />,
    },
    {
      text: "Real-time performance insights",
      icon: <TrendingUp size={16} className="text-indigo-400" />,
    },
    {
      text: "Structured and simplified content",
      icon: <BookOpen size={16} className="text-indigo-400" />,
    },
    {
      text: "Smart, adaptive learning paths",
      icon: <Brain size={16} className="text-indigo-400" />,
    },
  ];

  const features = [
    {
      icon: <BarChart3 size={22} />,
      title: "Progress Tracking",
      desc: "See real improvement with detailed insights and analytics",
      bgColor: "bg-orange-500",
    },
    {
      icon: <Brain size={22} />,
      title: "Personalized Learning",
      desc: "Content tailored to each student's unique pace and style",
      bgColor: "bg-[#e67e22]",
    },
    {
      icon: <MousePointer2 size={22} />,
      title: "Interactive Modules",
      desc: "Learn through quizzes, activities, and visual content",
      bgColor: "bg-[#f39c12]",
    },
    {
      icon: <BookOpen size={22} />,
      title: "Structured Curriculum",
      desc: "No confusion, just clear and organized learning paths",
      bgColor: "bg-[#d35400]",
    },
    {
      icon: <Trophy size={22} />,
      title: "Gamified Experience",
      desc: "Earn rewards, badges, and stay motivated every day",
      bgColor: "bg-[#e67e22]",
    },
    {
      icon: <Users size={22} />,
      title: "Parent Insights",
      desc: "Stay updated with your child's growth and achievements",
      bgColor: "bg-[#f39c12]",
    },
  ];

  const steps = [
    {
      icon: <UserPlus size={24} />,
      title: "Sign Up",
      desc: "Create your account in seconds",
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Choose Your Class",
      desc: "Select subjects and level",
    },
    {
      icon: <PlayCircle size={24} />,
      title: "Start Learning",
      desc: "Access structured lessons instantly",
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Track Progress",
      desc: "Monitor performance and improvement",
    },
  ];

  const stats = [
    {
      icon: <BarChart3 className="text-orange-500" size={30} />,
      value: "85%",
      label: "Students show improved performance",
    },
    {
      icon: <Target className="text-orange-500" size={30} />,
      value: "90%",
      label: "Better focus and consistency",
    },
    {
      icon: <Brain className="text-orange-500" size={30} />,
      value: "80%",
      label: "Stronger conceptual understanding",
    },
    {
      icon: <Trophy className="text-orange-500" size={30} />,
      value: "92%",
      label: "Increased confidence in studies",
    },
  ];

  const differentiations = [
    {
      icon: <Heart size={16} className="text-blue-500" />,
      title: "Not just content—guided learning experience",
      desc: "Every lesson is crafted with care, combining content with mentorship and support",
    },
    {
      icon: <Target size={16} className="text-blue-500" />,
      title: "Focus on results, not just completion",
      desc: "We measure real understanding and skill development, not just finished modules",
    },
    {
      icon: <Users size={16} className="text-blue-500" />,
      title: "Designed for both students and parents",
      desc: "Transparent insights that keep everyone aligned and informed about progress",
    },
    {
      icon: <Sparkles size={16} className="text-blue-500" />,
      title: "Simple UI, powerful outcomes",
      desc: "Clean, intuitive interface that makes complex learning feel effortless",
    },
  ];

  const trustPoints = [
    {
      icon: <ShieldCheck />,
      title: "Safe Learning Environment",
      desc: "Child-safe content with privacy protection",
    },
    {
      icon: <Star />,
      title: "Expert Content",
      desc: "Curated by education experts and teachers",
    },
    {
      icon: <Clock />,
      title: "Continuous Improvement",
      desc: "Regular updates based on feedback",
    },
    {
      icon: <Heart />,
      title: "Positive Feedback",
      desc: "Loved by families across the country",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />

      <PageHeader
        title="Why SkillSnap"
        subtitle="At SkillSnap, we don't just build products—we build a team that believes in learning, growing, and making real impact every day."
      />

      <StrugglingSection challenges={challenges} solutions={solutions} />
      <FeaturesSection features={features} />
      <HowItWorksSection steps={steps} />
      <StatsSection stats={stats} />
      <DifferentiationSection items={differentiations} />
      <TrustSection items={trustPoints} />

      <Footer />
    </div>
  );
};

export default WhySkillSnapPage;
