import React from "react";
import {
  ShieldCheck,
  Eye,
  Users,
  Ban,
  ShieldAlert,
  CheckCircle2,
  UserPlus,
  GraduationCap,
  PlayCircle,
  BarChart3,
} from "lucide-react";

import Navbar from "@/components/shared/Navbar";
import PageHeader from "@/components/shared/PageHeader";
import Footer from "@/components/shared/Footer";

import { SafetyGridSection } from "@/components/safety/SafetyGridSection";
import { SafetyStepsSection } from "@/components/safety/SafetyStepsSection";
import { HowItWorksSafety } from "@/components/safety/HowItWorksSafety";
import { ParentsSection } from "@/components/safety/ParentsSection";
import { ResponsibilitySection } from "@/components/safety/ResponsibilitySection";

const ChildSafetyPage = () => {
  // 🔹 Safety Cards
  const safetyItems = [
    {
      icon: <ShieldCheck size={20} className="text-blue-600" />,
      title: "Secure Data Protection",
      desc: "We follow strict data protection practices to ensure all user information is safe and secure.",
      iconBg: "bg-blue-50",
    },
    {
      icon: <Eye size={20} className="text-indigo-600" />,
      title: "Content Moderation",
      desc: "All content is reviewed and monitored to ensure it is appropriate and educational.",
      iconBg: "bg-indigo-50",
    },
    {
      icon: <Users size={20} className="text-purple-600" />,
      title: "Parental Awareness",
      desc: "Parents stay informed with full transparency into their child's activity and progress.",
      iconBg: "bg-purple-50",
    },
    {
      icon: <Ban size={20} className="text-slate-600" />,
      title: "No Unsafe Interactions",
      desc: "We prevent unsafe communication and ensure a controlled learning environment.",
      iconBg: "bg-slate-100",
    },
  ];

  // 🔹 How it works steps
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

  // 🔹 Parents section
  const parentItems = [
    { icon: <Eye size={24} />, label: "Transparent usage" },
    { icon: <ShieldAlert size={24} />, label: "No hidden risks" },
    { icon: <CheckCircle2 size={24} />, label: "Safe content only" },
    { icon: <Users size={24} />, label: "Controlled access" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />

      {/* HERO */}
      <PageHeader
        title="Child safety"
        subtitle="From secure data handling to moderated content and safe interactions, every layer of our platform is designed to protect and empower young learners."
      />

      {/* 1. Safety Grid */}
      <SafetyGridSection items={safetyItems} />

      {/* 2. Safety Steps */}
      <SafetyStepsSection />

      {/* 3. How It Works */}
      <HowItWorksSafety steps={steps} />

      {/* 4. Parents Section */}
      <ParentsSection items={parentItems} />

      {/* 5. Responsibility */}
      <ResponsibilitySection />

      <Footer />
    </div>
  );
};

export default ChildSafetyPage;