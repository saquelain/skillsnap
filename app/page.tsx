'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { CURRICULUM_DATA } from './curriculum';
import { FAQ_DATA } from './faqs-data';
import Navbar from '@/components/shared/Navbar';
import { 
  CheckCircle, 
  BookOpen, 
  Shield, 
  Award, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Code,
  Rocket,
  MessageCircle,
  Play,
  Headphones,
  Calendar,
  Clock,
  Lock,
  Smartphone,
  Mail,
  MapPin,
  Download,
  Phone,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Zap,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import HeroSection from '@/components/home/HeroSection';
import TeachingFlow from '@/components/home/TeachingFlow';
import ExploreCourses from '@/components/home/ExploreCourses';
import WhyStudents from '@/components/home/WhyStudents';
import WhyParents from '@/components/home/WhyParents';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FAQSection from '@/components/shared/FAQSection';
import TeamSection from '@/components/home/TeamSection';
import FounderSection from '@/components/home/FounderSection';
import ContactSection from '@/components/home/ContactSection';
import Footer from '@/components/shared/Footer';

const LearningJourney = dynamic(() => import('@/components/home/LearningJourney'), {
  loading: () => (
    <div className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
        </div>
      </div>
    </div>
  ),
  ssr: false
});

const AppDownload = dynamic(() => import('@/components/home/AppDownload'), {
  loading: () => (
    <div className="bg-blue-950 py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-blue-800 rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-blue-800 rounded w-96 mx-auto"></div>
        </div>
      </div>
    </div>
  ),
  ssr: false
});

const iconPaths: Record<string, string> = {
  Calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  Clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2",
  Lock: "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",
  Code: "M16 18l6-6-6-6M8 6l-6 6 6 6"
};

// ===========================================
// MAIN PAGE COMPONENT
// ===========================================
export default function SkillsnapLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("Class 6");
  const [expandedCard, setExpandedCard] = useState<number | string | null>(null);

  const BLUR_DATA_URL = 
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAKAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwABmg//Z';

  // ✅ OPTIMIZED: Consolidated form state
  const [formState, setFormState] = useState({
    data: { name: '', phone: '', email: '', class: '', board: '', stateBoardName: '' },
    isSubmitting: false,
    message: { type: '', text: '' },
    highlightForm: false
  });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      data: { ...prev.data, [name]: value }
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, isSubmitting: true, message: { type: '', text: '' } }));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.data.name,
          phone: formState.data.phone,
          email: formState.data.email || undefined,
          message: `Class ${formState.data.class} inquiry`,
          source: 'contact_form',
          board: formState.data.board || undefined,
          stateBoardName: formState.data.board === 'State Board' && formState.data.stateBoardName 
            ? formState.data.stateBoardName 
            : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      const params = new URLSearchParams({ name: formState.data.name });
      window.location.href = `/thank-you?${params}`;
    } catch (error: any) {
      setFormState(prev => ({ 
        ...prev, 
        isSubmitting: false,
        message: { type: 'error', text: error.message || 'Failed to submit. Please try again.' }
      }));
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const scrollToContact = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      setFormState(prev => ({ ...prev, highlightForm: true }));
      setTimeout(() => {
        setFormState(prev => ({ ...prev, highlightForm: false }));
      }, 1000);
    }, 500);
  };

  const features = [
    {
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-100",
      title: "Immersive Skill-Building Sessions",
      desc: "These sessions are designed to develop real-world competencies through hands-on practice and guided learning."
    },
    {
      icon: Shield,
      color: "text-teal-600",
      bg: "bg-teal-100",
      title: "Tailored Learning Experiences",
      desc: "We deliver tailored learning experiences that adapt to individual strengths and learning needs."
    },
    {
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-100",
      title: "Consistent Smart Progress Insights for Parents",
      desc: "Parents receive consistent, data driven insights to confidently track their child's academic progress."
    },
    {
      icon: Award,
      color: "text-rose-600",
      bg: "bg-rose-100",
      title: "Gamified Learning",
      desc: "Our modern teaching approach blends visuals, quizzes, and gamified learning for better understanding."
    },
    {
      icon: Headphones,
      color: "text-orange-600",
      bg: "bg-orange-100",
      title: "24x7 Mentor Support",
      desc: "Our mentors provide one-on-one support to ensure every learner stays on track with our modern Ed-Tech approach."
    },
    {
      icon: Download,
      color: "text-cyan-600",
      bg: "bg-cyan-100",
      title: "Downloadable Notes & Smart Revision Material",
      desc: "Every concept is supported with structured notes and revision-ready resources, helping students revise efficiently and parents stay confident."
    }
  ];

  const XIcon = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  
  const socialLinks = [
    { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61586000617763", label: "Facebook", hoverColor: "hover:bg-blue-600" },
    { Icon: Instagram, href: "https://www.instagram.com/skillsnaplearning", label: "Instagram", hoverColor: "hover:bg-pink-600" },
    { Icon: XIcon, href: "https://x.com/skillsnaplearn", label: "X", hoverColor: "hover:bg-black" },
    { Icon: Linkedin, href: "https://www.linkedin.com/company/skillsnap-learning-pvt-ltd/posts/?feedView=all", label: "LinkedIn", hoverColor: "hover:bg-blue-700" },
    { Icon: Youtube, href: "https://www.youtube.com/@skillsnaplearn", label: "YouTube", hoverColor: "hover:bg-red-600" },
  ];

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800 selection:bg-orange-200">
      
      {/* --- Navbar --- */}
      <Navbar />
      <HeroSection />
      <TeachingFlow />
      <ExploreCourses />
      <WhyStudents />
      <WhyParents />
      <WhyChooseUs />
      <FAQSection />
      <TeamSection />
      <FounderSection />
      <ContactSection />
      <Footer />

    </div>
  );
}