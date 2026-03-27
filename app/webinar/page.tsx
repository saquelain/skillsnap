'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/shared/Navbar';
import { 
  Calendar,
  Clock,
  Video,
  Users,
  CheckCircle,
  Award,
  TrendingUp,
  Brain,
  Code,
  Shield,
  Loader2,
  Sparkles,
  AlertCircle
} from 'lucide-react';

// Reusable animation component
const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

interface FormData {
  student: {
    name: string;
    class: string;
    biggestProblem: string;
    board: string;
    stateBoardName: string;
  };
  parent: {
    name: string;
    phone: string;
    wantsCounselling: boolean;
  };
}

export default function WebinarPage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState<FormData>({
    student: { name: '', class: '', biggestProblem: '', board: '', stateBoardName: '' },
    parent: { name: '', phone: '', wantsCounselling: false },
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleStudentChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      student: { ...prev.student, [name]: value }
    }));
  }, []);

  const handleParentChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      parent: { 
        ...prev.parent, 
        [name]: type === 'checkbox' ? checked : value 
      }
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/webinar/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Redirect to success page with registration ID
      router.push(`/webinar/success?id=${data.data.registrationId}`);
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to register. Please try again.' 
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800">
      
      {/* Navbar */}
      <Navbar activePage="home" ctaText="Enroll Now" ctaHref="/admission" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="absolute top-0 right-0 -mr-20 w-[500px] h-[500px] bg-orange-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left: Content */}
            <div>
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6">
                  <Sparkles size={16} />
                  <span>FREE LIVE WEBINAR • CLASS 6–10</span>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.1}>
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-6 leading-tight">
                  Is Your Child Falling Behind in Studies?
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Join our FREE live webinar for parents and students to improve marks, confidence, and future tech skills like AI & Advanced Computing.
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="space-y-4 mb-8">
                  {[
                    { icon: AlertCircle, text: 'Common problems students face in Class 6–10' },
                    { icon: TrendingUp, text: 'How to improve marks & focus fast' },
                    { icon: Brain, text: 'Smart learning techniques used by toppers' },
                    { icon: Code, text: 'Introduction to AI, Coding & Advanced Computing' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center shrink-0 mt-0.5">
                        <item.icon size={14} className="text-teal-600" />
                      </div>
                      <span className="text-gray-700 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: Users, text: 'Parents & Students Can Join' },
                    { icon: Award, text: 'Expert Academic Counsellors' },
                    { icon: Clock, text: 'Limited Seats Available' },
                  ].map((tag, idx) => (
                    <div key={idx} className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600">
                      <tag.icon size={16} className="text-blue-600" />
                      <span className="font-medium">{tag.text}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right: Registration Form Card */}
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-blue-950">
                  <span className="w-1.5 h-8 bg-orange-500 rounded-full"></span>
                  Register Free Now
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {message.text && (
                    <div className={`p-3 rounded-lg text-sm ${
                      message.type === 'success' 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                      {message.text}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.student.name}
                      onChange={handleStudentChange}
                      required
                      disabled={isSubmitting}
                      placeholder="Enter student's name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Parent Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.parent.name}
                      onChange={handleParentChange}
                      required
                      disabled={isSubmitting}
                      placeholder="Enter parent's name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mobile Number (WhatsApp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.parent.phone}
                      onChange={handleParentChange}
                      required
                      disabled={isSubmitting}
                      pattern="[6-9][0-9]{9}"
                      title="Please enter a valid 10-digit Indian mobile number"
                      placeholder="Enter 10-digit mobile number"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Class <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="class"
                      value={formData.student.class}
                      onChange={handleStudentChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    >
                      <option value="">Select Class</option>
                      <option value="6">Class 6</option>
                      <option value="7">Class 7</option>
                      <option value="8">Class 8</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Board of Education
                    </label>
                    <select
                      name="board"
                      value={formData.student.board}
                      onChange={handleStudentChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    >
                      <option value="">Select Board (optional)</option>
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="State Board">State Board</option>
                    </select>
                    {formData.student.board === 'State Board' && (
                      <input
                        type="text"
                        name="stateBoardName"
                        value={formData.student.stateBoardName}
                        onChange={handleStudentChange}
                        placeholder="Enter your state board name (optional)"
                        disabled={isSubmitting}
                        className="w-full mt-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Biggest Problem <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="biggestProblem"
                      value={formData.student.biggestProblem}
                      onChange={handleStudentChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    >
                      <option value="">Select biggest challenge</option>
                      <option value="Low marks">Low marks</option>
                      <option value="No interest">No interest in studies</option>
                      <option value="Weak basics">Weak basics/fundamentals</option>
                      <option value="Exam fear">Exam fear/anxiety</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="wantsCounselling"
                        checked={formData.parent.wantsCounselling}
                        onChange={handleParentChange}
                        disabled={isSubmitting}
                        className="w-5 h-5 mt-0.5 text-orange-600 focus:ring-orange-500 rounded"
                      />
                      <span className="text-sm text-gray-600">
                        Want a free counselling call from our academic experts?
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white font-bold py-4 rounded-lg shadow-lg shadow-green-200 hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Registering...
                      </>
                    ) : (
                      <>
                        <CheckCircle size={20} />
                        Register Free Now
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-gray-500">
                    We'll send webinar link on WhatsApp before the session
                  </p>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Webinar Details Strip */}
      <section className="py-6 bg-gradient-to-r from-blue-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <Calendar size={20} className="text-orange-400" />
              <div>
                <p className="text-xs text-blue-200">Schedule</p>
                <p className="font-bold">Every Saturday</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-blue-700"></div>
            <div className="flex items-center gap-2">
              <Video size={20} className="text-orange-400" />
              <div>
                <p className="text-xs text-blue-200">Mode</p>
                <p className="font-bold">Live on Zoom</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-blue-700"></div>
            <div className="flex items-center gap-2">
              <Award size={20} className="text-orange-400" />
              <div>
                <p className="text-xs text-blue-200">Speaker</p>
                <p className="font-bold">Academic Expert Team</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-blue-700"></div>
            <div className="flex items-center gap-2">
              <Users size={20} className="text-orange-400" />
              <div>
                <p className="text-xs text-blue-200">Status</p>
                <p className="font-bold">FREE Webinar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Attend This Webinar */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Why Attend This Webinar?
              </h2>
              <p className="text-lg text-gray-600">
                Designed to help both parents and students succeed
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                color: 'text-blue-600',
                bg: 'bg-blue-100',
                title: 'Academic Improvement',
                desc: 'Improve marks & fundamentals'
              },
              {
                icon: Shield,
                color: 'text-teal-600',
                bg: 'bg-teal-100',
                title: 'Confidence Building',
                desc: 'Reduce exam fear & stress'
              },
              {
                icon: Brain,
                color: 'text-purple-600',
                bg: 'bg-purple-100',
                title: 'Smart Learning System',
                desc: 'Study methods used by toppers'
              },
              {
                icon: Code,
                color: 'text-orange-600',
                bg: 'bg-orange-100',
                title: 'Future Tech Skills',
                desc: 'AI, Coding, Advanced Computing for school students'
              },
            ].map((item, idx) => (
              <FadeIn delay={idx * 0.1} key={idx}>
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all h-full">
                  <div className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <item.icon size={28} className={item.color} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-center mb-12 text-blue-950">
              What Parents Say
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: 'My child improved marks in 3 months',
                author: 'Parent of Class 9 Student'
              },
              {
                text: 'Best guidance system for parents',
                author: 'Parent of Class 7 Student'
              },
              {
                text: 'Very helpful for future career planning',
                author: 'Parent of Class 10 Student'
              },
            ].map((testimonial, idx) => (
              <FadeIn delay={idx * 0.1} key={idx}>
                <div className="p-6 bg-white rounded-xl border border-gray-200">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-3 italic">&ldquo;{testimonial.text}&rdquo;</p>
                  <p className="text-sm text-gray-500 font-medium">— {testimonial.author}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency Block */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-orange-50 border-y border-orange-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-bold mb-4">
              <Clock size={16} />
              <span>LIMITED SEATS AVAILABLE</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Registeration Closing Soon
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Free for Limited Parents Only
            </p>
            <button 
              onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <Sparkles size={20} />
              Register Free Now
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 text-gray-400">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <Image 
                  src="/skillsnaplogotransparent.png" 
                  alt="SkillSnap Logo" 
                  width={300}
                  height={120}
                  className="h-24 w-auto object-contain"
                />
              </div>
              <p className="text-sm">Building Future-Ready Students</p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm mb-2">Contact Us</p>
              <p className="text-white font-medium">+91 93119 33961</p>
              <p className="text-sm">info@skillsnaplearning.com</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 SkillSnap Learning Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-orange-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="hover:text-orange-400 transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}