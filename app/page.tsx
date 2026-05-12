'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Navbar from '@/components/shared/Navbar';
import HeroSection from '@/components/home/HeroSection';
import TeachingFlow from '@/components/home/TeachingFlow';
import BrowseCourses from '@/components/home/BrowseCourses';
import WhyStudents from '@/components/home/WhyStudents';
import WhyParents from '@/components/home/WhyParents';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FAQSection from '@/components/shared/FAQSection';
import TeamSection from '@/components/home/TeamSection';
import FounderSection from '@/components/shared/FounderSection';
import ContactSection from '@/components/shared/ContactSection';
import Footer from '@/components/shared/Footer';
import { SoftwareApplicationSchema, FAQSchema } from '@/components/shared/StructuredData';
import { OrganizationSchema, WebsiteSchema } from '@/components/shared/StructuredData';
import HomeInfoSection from '@/components/home/HomeInfoSection';



// ===========================================
// MAIN PAGE COMPONENT
// ===========================================
export default function SkillsnapLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedCard, setExpandedCard] = useState<number | string | null>(null);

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


  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800 selection:bg-orange-200">
      
      <OrganizationSchema />
      <WebsiteSchema />
      <SoftwareApplicationSchema />
      <FAQSchema />               
       
      <Navbar />
      <HeroSection />
      <TeachingFlow />
      <BrowseCourses />
      <WhyStudents />
      <WhyParents />
      <WhyChooseUs />
      <TeamSection />
      <FAQSection />
      {/* <FounderSection /> */}
      {/* <ContactSection /> */}
      <HomeInfoSection />
      <Footer />

    </div>
  );
}
