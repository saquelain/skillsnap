'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useBatchTimer } from '@/hooks/useBatchTimer';
import { submitBatchLandingForm } from '@/lib/batchTimer';
import { AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { 
  Clock,
  Users,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Phone,
  Award,
  ChevronUp,
  ChevronDown,
  Rocket,
  Code,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import { CURRICULUM_DATA } from '../curriculum';

const BATCH_PLANS = {
  basic: {
    id: 'basic',
    name: 'Basic Learning',
    price: 7999,
    originalPrice: 12999,
    discount: '38% OFF',
    savings: 5000,
    emi: 'EMI up to 12 months',
    features: [
      { label: 'Subjects', value: 'English, Maths, Science' },
      { label: 'Weekly Tests', included: true },
      { label: 'Monthly Tests', included: true },
      { label: 'Daily Tests', included: false },
      { label: 'Downloadable Notes', included: false },
      { label: 'Coding & Future Skills', included: false },
      { label: '24×7 Doubt Support', included: false },
      { label: 'Career Counselling', included: false },
      { label: 'Parent Dashboard', included: false },
    ],
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced Learning',
    price: 17999,
    originalPrice: 29999,
    discount: '40% OFF',
    savings: 12000,
    emi: 'EMI up to 12 months',
    features: [
      { label: 'Subjects', value: 'English, Maths, Science, SST' },
      { label: 'Weekly Tests', included: true },
      { label: 'Monthly Tests', included: true },
      { label: 'Daily Tests', included: true },
      { label: 'Downloadable Notes', included: true },
      { label: 'Coding & Future Skills', included: false },
      { label: '24×7 Doubt Support', included: true },
      { label: 'Career Counselling', value: 'Every 6 months' },
      { label: 'Parent Dashboard', included: false },
    ],
  },
  elite: {
    id: 'elite',
    name: 'Elite Learning',
    price: 23999,
    originalPrice: 39999,
    discount: '40% OFF',
    savings: 16000,
    badge: '⭐ Best Value',
    emi: 'No-cost EMI up to 6 months',
    features: [
      { label: 'Subjects', value: 'English, Maths, Science, SST, Coding' },
      { label: 'Weekly Tests', included: true },
      { label: 'Monthly Tests', included: true },
      { label: 'Daily Tests', included: true },
      { label: 'Downloadable Notes', included: true },
      { label: 'Coding & Future Skills', included: true },
      { label: '24×7 Doubt Support', included: true },
      { label: 'Career Counselling', value: 'Every 3 months' },
      { label: 'Parent Dashboard & App', included: true },
    ],
    extras: ['🎁 Life Skills Bundle (Worth ₹34,000) included FREE!'],
  },
  lifeskills: {
    id: 'lifeskills',
    name: 'Life Skills Growth Bundle',
    price: 15300,
    originalPrice: 34000,
    discount: '55% OFF',
    savings: 18700,
    emi: 'EMI up to 6 months',
    badge: '🆕 New Course',
    features: [
      { label: 'Communication Skills', included: true },
      { label: 'Money & Financial Literacy', included: true },
      { label: 'Thinking & Problem Solving', included: true },
      { label: 'Social & Leadership Skills', included: true },
      { label: 'Career & Future Skills', included: true },
      { label: 'Digital & Modern Skills', included: true },
      { label: 'Personal Development', included: true },
      { label: 'Life Skills', included: true },
    ],
    extras: ['🎁 FREE with Elite Learning Plan!'],
  },
  coding: {
    id: 'coding',
    name: 'Web Dev & Digital Creation',
    price: 9999,
    originalPrice: 17999,
    discount: '44% OFF',
    savings: 8000,
    emi: 'EMI up to 12 months',
    badge: '💻 New Course',
    features: [
      { label: 'Digital & Internet Foundations', included: true },
      { label: 'HTML, CSS, JavaScript, PHP, Python', included: true },
      { label: 'WordPress & Shopify Mastery', included: true },
      { label: 'Real-Time Website Development', included: true },
      { label: 'App Development Concepts', included: true },
      { label: 'Free Domain + Hosting', included: true },
      { label: 'Free Photoshop & Canva Pro', included: true },
      { label: '3 Months Extra Recorded Access', included: true },
    ],
    extras: ['🎁 Free Domain, Hosting & Design Tools Included!'],
  },
};

const TESTIMONIALS = [
  {
    parent: "Priya Sharma",
    relation: "Mother of Aarav (Class 8)",
    text: "My son's marks improved from 65% to 88% in just 6 months. The coding classes are a bonus — he's now building his own apps!",
    rating: 5
  },
  {
    parent: "Rajesh Kumar",
    relation: "Father of Ananya (Class 9)",
    text: "Best decision we made. Teachers are excellent, and the parent dashboard helps me track her progress daily. She actually enjoys studying now!",
    rating: 5
  },
  {
    parent: "Meera Patel",
    relation: "Mother of Rohan (Class 7)",
    text: "Worth every rupee. The 24×7 doubt support is amazing — Rohan gets instant help whenever stuck. Highly recommend!",
    rating: 5
  },
  {
    parent: "Sunita Verma",
    relation: "Mother of Ishaan (Class 6)",
    text: "Ishaan was scared of Maths before joining. Now he solves problems for fun! The interactive teaching method really works wonders.",
    rating: 5
  },
  {
    parent: "Amit Gupta",
    relation: "Father of Sneha (Class 10)",
    text: "Sneha scored 95% in her boards after joining SkillSnap. The structured study plan and regular tests kept her on track throughout the year.",
    rating: 5
  },
  {
    parent: "Kavita Reddy",
    relation: "Mother of Arjun (Class 8)",
    text: "The coding curriculum is fantastic. Arjun built a calculator app and a quiz game all by himself. He's now interested in a career in tech!",
    rating: 5
  },
  {
    parent: "Deepak Singh",
    relation: "Father of Riya (Class 7)",
    text: "We tried 3 different tuitions before SkillSnap. Nothing worked like this. Riya's confidence has completely transformed in just 4 months.",
    rating: 5
  },
  {
    parent: "Anjali Nair",
    relation: "Mother of Dev (Class 9)",
    text: "The teachers genuinely care about each student. Dev gets personal attention even in group classes. His Science marks jumped from C to A grade!",
    rating: 5
  },
  {
    parent: "Vikram Joshi",
    relation: "Father of Kavya (Class 6)",
    text: "Kavya looks forward to her SkillSnap classes every day. The gamified learning approach keeps her engaged. No more fighting over study time!",
    rating: 5
  },
  {
    parent: "Pooja Agarwal",
    relation: "Mother of Aditya (Class 10)",
    text: "Aditya was average in school. After one year with SkillSnap, he's now among the top 5 in his class. The doubt-clearing sessions are a lifesaver.",
    rating: 5
  },
  {
    parent: "Ramesh Iyer",
    relation: "Father of Prachi (Class 8)",
    text: "The Olympiad preparation included in the program is excellent. Prachi qualified for the state level in both Maths and Science Olympiads!",
    rating: 5
  },
  {
    parent: "Neha Kapoor",
    relation: "Mother of Sahil (Class 7)",
    text: "As a working mother, the recorded classes and parent dashboard are a blessing. I can track Sahil's progress anytime. He improved by 30% in 3 months.",
    rating: 5
  },
  {
    parent: "Suresh Menon",
    relation: "Father of Ananya (Class 6)",
    text: "My daughter was struggling with English comprehension. The SkillSnap teachers made it so easy with storytelling techniques. She now reads books for fun!",
    rating: 5
  },
  {
    parent: "Fatima Khan",
    relation: "Mother of Zain (Class 9)",
    text: "Zain was addicted to mobile games. SkillSnap channeled that screen time into coding. He now spends 2 hours daily learning Python instead of gaming!",
    rating: 5
  },
  {
    parent: "Sanjay Tiwari",
    relation: "Father of Megha (Class 10)",
    text: "The mock test series for boards was incredibly helpful. Megha felt fully prepared and confident on exam day. She scored 92% — we're thrilled!",
    rating: 5
  }
];

function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = TESTIMONIALS.length - slidesPerView;

  const goNext = useCallback(() => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goNext, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goNext]);

  const pauseAndResume = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 6000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
    setTimeout(() => setIsAutoPlaying(true), 6000);
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
            What Parents Say About Us
          </h2>
          <p className="text-xl text-gray-600">Real feedback from Batch 2025-26</p>
          <p className="text-lg text-orange-600 font-semibold italic mt-2">
            Building confidence, not just marks.
          </p>
        </div>

        <div className="relative">
          {/* Prev Button */}
          <button
            onClick={() => { goPrev(); pauseAndResume(); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-5 z-20 w-11 h-11 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-orange-50 hover:border-orange-300 transition-all group"
            aria-label="Previous"
          >
            <ChevronLeft size={20} className="text-gray-600 group-hover:text-orange-600" />
          </button>

          {/* Next Button */}
          <button
            onClick={() => { goNext(); pauseAndResume(); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-5 z-20 w-11 h-11 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-orange-50 hover:border-orange-300 transition-all group"
            aria-label="Next"
          >
            <ChevronRight size={20} className="text-gray-600 group-hover:text-orange-600" />
          </button>

          {/* Track */}
          <div
            className="overflow-hidden mx-4 md:mx-8"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * (100 / slidesPerView)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
            >
              {TESTIMONIALS.map((testimonial, i) => (
                <div
                  key={i}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-7 border border-blue-100 h-full flex flex-col relative">
                    <div className="absolute top-4 right-5 opacity-10">
                      <Quote size={40} className="text-blue-900" />
                    </div>

                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <span key={j} className="text-yellow-500 text-lg">⭐</span>
                      ))}
                    </div>

                    <p className="text-gray-700 mb-6 italic leading-relaxed flex-1 text-[15px]">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    <div className="flex items-center gap-3 pt-4 border-t border-blue-100/60">
                      <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {testimonial.parent[0]}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{testimonial.parent}</p>
                        <p className="text-xs text-gray-500">{testimonial.relation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrentIndex(i); pauseAndResume(); }}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'w-8 h-3 bg-orange-500'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "When does Batch 2026-27 start?",
      a: "Classes begin on March 1, 2026. Orientation session is on February 15, 2026."
    },
    {
      q: "What if my child misses a class?",
      a: "All classes are recorded and available for 24 hours. Plus, we provide class notes and practice materials."
    },
    {
      q: "What device is required?",
      a: "Any laptop, tablet, or smartphone with stable internet. We provide technical support if needed."
    },
    {
      q: "Is there a refund policy?",
      a: "Yes, 100% refund if you're not satisfied within first 3 days of batch starting."
    }
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <div key={i} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-900">{faq.q}</span>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight size={20} className="transform rotate-90" />
            </motion.div>
          </button>
          
          <motion.div
            initial={false}
            animate={{ height: openIndex === i ? 'auto' : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 text-gray-700 bg-gray-50">
              {faq.a}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export default function BatchLandingPage() {
  const { deadline, seatsRemaining, timeRemaining, isLoading } = useBatchTimer();
  const [activeTab, setActiveTab] = useState("Class 6");
  const [expandedCard, setExpandedCard] = useState<number | string | null>(null);
  const [activePlan, setActivePlan] = useState('elite');

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };
    
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    class: '',
    board: '',
    stateBoardName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      await submitBatchLandingForm({
        name: formData.name,
        phone: formData.phone,
        email: formData.email || undefined,
        message: `Class ${formData.class} - Batch 2026-27 Landing Page`,
        board: formData.board || undefined,
        stateBoardName: formData.board === 'State Board' && formData.stateBoardName 
          ? formData.stateBoardName 
          : undefined,
      });

      // Redirect to thank you page
      const params = new URLSearchParams({
        name: formData.name,
        class: formData.class
      });
      window.location.href = `/batch-2026-27/thank-you?${params.toString()}`;
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'Failed to submit' 
    });
    setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white font-poppins">
      {/* Navbar */}
        <Navbar activePage="home" ctaText="Enroll Now" ctaHref="/admission" />
        

      {/* SECTIONS WILL GO HERE */}
      {/* Urgency Bar - Sticky */}
        {!isLoading && (
        <div className="fixed top-20 w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 z-40 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
            {/* Timer */}
            <div className="flex items-center gap-2">
                <Clock size={20} className="animate-pulse" />
                <span className="font-bold">Registration Closes In:</span>
                <div className="bg-white text-orange-600 px-3 py-1 rounded-md font-mono font-bold">
                {String(timeRemaining.hours).padStart(2, '0')}:
                {String(timeRemaining.minutes).padStart(2, '0')}:
                {String(timeRemaining.seconds).padStart(2, '0')}
                </div>
            </div>

            {/* Seats */}
            <div className="flex items-center gap-2">
                <Users size={20} />
                <span className="font-semibold">Limited Seats Available</span>
            </div>

            {/* CTA Button */}
      
            <a  href="#hero"
                onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold text-sm hover:bg-orange-50 transition-all whitespace-nowrap"
            >
                Register Now
            </a>
            </div>
        </div>
        )}

        {/* Hero Section */}
        <section id="hero" className="mt-10 pt-32 pb-16 bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50 relative overflow-hidden">
        {/* Decorative blurs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left: Copy */}
            <div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-bold mb-6">
                <Sparkles size={16} />
                Batch 2026-27 Now Open
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-6 leading-tight">
                Transform Your Child's Future in Just
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mt-2">
                    One Academic Year
                </span>
                </h1>
                
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                India's only program that combines <strong>school academics</strong> with <strong>future tech skills</strong> — proven to improve grades by 2+ levels.
                </p>

                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-bold mb-8">
                    <CheckCircle size={16} />
                    Exclusively for CBSE Students (Class 6-10) + Olympiad Exam Prep
                </div>

                {/* Trust indicators */}
                <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-600" />
                    <span className="text-gray-700 font-medium">500+ Students Enrolled</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-600" />
                    <span className="text-gray-700 font-medium">95% Grade Improvement</span>
                </div>
                </div>

                {/* Desktop: Show benefits here */}
                <div className="hidden lg:block space-y-4">
                {['Live Classes by Expert Teachers', 'Coding & Future Skills Included', '24×7 Doubt Support'].map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle size={16} className="text-white" />
                    </div>
                    <span className="text-gray-800 font-medium">{benefit}</span>
                    </div>
                ))}
                </div>
            </motion.div>
            </div>

            {/* Right: Form */}
            <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            >
            <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-orange-200">
                <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-blue-950 mb-2">
                    Reserve Your Seat Now
                </h3>
                <p className="text-gray-600">Limited seats in each class</p>

                {/* Add this new badge */}
                <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
                    <CheckCircle size={16} />
                    CBSE Students Only • Olympiad Prep Included
                </div>
                
                {/* Show seats for selected class or total */}
                {!isLoading && formData.class && (
                    <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-bold">
                    <Users size={16} />
                    Only {(seatsRemaining as any)[formData.class]} seats left in Class {formData.class}
                    </div>
                )}
                </div>

                {message.text && (
                <div className={`mb-4 p-3 rounded-lg text-sm ${
                    message.type === 'error' 
                    ? 'bg-red-100 text-red-700 border border-red-200' 
                    : 'bg-green-100 text-green-700 border border-green-200'
                }`}>
                    {message.text}
                </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Parent's/Student's Name *"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                />

                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="WhatsApp Number *"
                    required
                    pattern="[6-9][0-9]{9}"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address (Optional)"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                />

                <select
                    name="class"
                    value={formData.class}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                >
                    <option value="">Select Student's Class *</option>
                    {['6', '7', '8', '9', '10'].map(cls => (
                    <option key={cls} value={cls}>Class {cls}</option>
                    ))}
                </select>

                <select
                  name="board"
                  value={formData.board}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                >
                  <option value="">Select Board (optional)</option>
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="State Board">State Board</option>
                </select>

                {formData.board === 'State Board' && (
                  <input
                    type="text"
                    name="stateBoardName"
                    value={formData.stateBoardName}
                    onChange={handleChange}
                    placeholder="Enter your state board name (optional)"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                  />
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isSubmitting ? 'Submitting...' : (
                    <>
                        Reserve My Seat <ArrowRight size={20} />
                    </>
                    )}
                </button>

                <p className="text-xs text-center text-gray-500">
                    🔒 Your information is 100% secure
                </p>
                </form>
            </div>
            </motion.div>
        </div>
        </section>

        {/* Problem-Solution Section */}
        <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Are You Worried About Your Child's Future?
            </h2>
            <p className="text-xl text-gray-600">You're not alone. Here's what parents tell us:</p>
            <p className="text-lg text-orange-600 font-semibold">
                Online Classes for CBSE Classes 6 to 10 with Olympiad Exam Preparation
            </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
                {
                problem: "Falling Grades",
                detail: "Traditional coaching isn't working. Your child is falling behind despite tuitions.",
                icon: "📉"
                },
                {
                problem: "Zero Interest in Studies",
                detail: "Spends hours on phone/games but can't focus on homework for 10 minutes.",
                icon: "😔"
                },
                {
                problem: "Unprepared for Future",
                detail: "Schools don't teach coding or tech skills needed for modern careers.",
                icon: "⚠️"
                }
            ].map((item, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center"
                >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-red-900 mb-3">{item.problem}</h3>
                <p className="text-gray-700">{item.detail}</p>
                </motion.div>
            ))}
            </div>

            {/* Solution */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-10 border-2 border-green-200">
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-blue-950 mb-4">
                ✨ We Have the Solution
                </h3>
                <p className="text-xl text-gray-700">
                SkillSnap's proven system transforms struggling students into confident achievers
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {[
                {
                    title: "Interactive Sessions",
                    desc: "Makes studying fun with quizzes, rewards, and interactive lessons",
                    icon: "🎯"
                },
                {
                    title: "Expert Live Teachers",
                    desc: "Not pre-recorded videos — real teachers, real-time doubt solving",
                    icon: "👨‍🏫"
                },
                {
                    title: "Future Skills Included",
                    desc: "Coding, AI, tech skills that give your child a career advantage",
                    icon: "💻"
                }
                ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h4 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                ))}
            </div>
            </div>
        </div>
        </section>

        {/* Results Section */}
        <section className="py-20 bg-gradient-to-br from-blue-950 to-purple-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500 rounded-full blur-3xl opacity-20" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Real Results from Last Batch
            </h2>
            <p className="text-xl text-blue-200">Students who joined Batch 2025-26 achieved:</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[
                { stat: "95%", label: "Improved by 2+ Grades" },
                { stat: "500+", label: "Students Enrolled" },
                { stat: "24×7", label: "Expert Support" },
                { stat: "100%", label: "Parent Satisfaction" }
            ].map((item, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
                >
                <div className="text-5xl font-extrabold text-orange-400 mb-2">{item.stat}</div>
                <div className="text-blue-200">{item.label}</div>
                </motion.div>
            ))}
            </div>

            {/* Outcome cards */}
            <div className="grid md:grid-cols-3 gap-6">
            {[
                {
                outcome: "Academic Excellence",
                points: ["Top marks in board exams", "Strong foundation in all subjects", "Exam-ready confidence"]
                },
                {
                outcome: "Future-Ready Skills",
                points: ["Coding & programming mastery", "Problem-solving mindset", "Tech career advantage"]
                },
                {
                outcome: "Complete Support",
                points: ["Daily progress tracking", "Parent dashboard access", "Instant doubt resolution"]
                }
            ].map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4 text-orange-400">{item.outcome}</h3>
                <ul className="space-y-2">
                    {item.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-400 mt-0.5 shrink-0" />
                        <span className="text-blue-100">{point}</span>
                    </li>
                    ))}
                </ul>
                </div>
            ))}
            </div>
        </div>
        </section>

        {/* Testimonials Carousel */}
        <TestimonialsCarousel />

        {/* How It Works - Timeline */}
        <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                How Batch 2026-27 Works
            </h2>
            <p className="text-xl text-gray-600">Your child's journey to success in 3 simple steps</p>
            </div>

            <div className="space-y-8">
            {[
                {
                step: "1",
                title: "Register Today",
                date: "Now - Feb 10, 2026",
                desc: "Fill the form above and our counselor will call you within 24 hours to confirm your seat.",
                color: "orange"
                },
                {
                step: "2",
                title: "Orientation Session",
                date: "February 15, 2026",
                desc: "Join the online orientation, understand the curriculum, receive digital study materials, and complete payment.",
                color: "blue"
                },
                {
                step: "3",
                title: "Classes Begin",
                date: "March 1, 2026",
                desc: "Live interactive classes start. Your child begins their transformation journey!",
                color: "green"
                }
            ].map((item, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 items-start"
                >
                <div className={`shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${
                    item.color === 'orange' ? 'from-orange-500 to-red-500' :
                    item.color === 'blue' ? 'from-blue-500 to-purple-500' :
                    'from-green-500 to-teal-500'
                } flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                    {item.step}
                </div>
                
                <div className="flex-1 bg-white rounded-xl p-6 shadow-md border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm font-semibold text-orange-600 mb-3">{item.date}</p>
                    <p className="text-gray-700">{item.desc}</p>
                </div>
                </motion.div>
            ))}
            </div>

            {/* CTA after timeline */}
            <div className="text-center mt-12">
            <a
                href="#hero"
                onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
                Register Now <ArrowRight size={20} />
            </a>
            </div>
        </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">Explore Our Syllabus</h2>
            <p className="text-lg text-gray-600">Select your child's class to see what they will learn.</p>
            </div>

            <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-full shadow-lg">
                <Award size={20} />
                <span className="font-bold text-lg">SkillSnap Career Accelerator</span>
            </div>
            </div>

            <div className="flex justify-start md:justify-center mb-12 overflow-x-auto pb-4 no-scrollbar px-6 md:px-0">
            <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm min-w-max">
              {Object.keys(CURRICULUM_DATA).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setExpandedCard(null); 
                  }}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeTab === tab 
                    ? "bg-blue-950 text-white shadow-md" 
                    : "text-gray-500 hover:text-blue-900 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid md:grid-cols-2 gap-6 items-start">
                {CURRICULUM_DATA[activeTab]?.filter((card: any) => !card.isCoding).length > 0 ? (
                  CURRICULUM_DATA[activeTab].filter((card: any) => !card.isCoding).map((card: any, idx: number) => (
                    <div key={idx} className={`bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden ${expandedCard === idx ? 'ring-2 ring-orange-100' : ''}`}>
                      <div className="p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`w-12 h-12 ${card.bg} rounded-lg flex items-center justify-center shrink-0`}>
                            <card.icon size={24} className={card.color} />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800">{card.subject}</h3>
                            {card.tagline && <p className="text-xs text-gray-500 font-medium italic mt-1">{card.tagline}</p>}
                          </div>
                        </div>
                        
                        <ul className="space-y-3 mb-6">
                          {card.summary.map((topic: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 text-gray-600">
                              <CheckCircle size={18} className="text-teal-500 mt-1 shrink-0" />
                              <span className="text-sm font-medium">{topic}</span>
                            </li>
                          ))}
                        </ul>

                        <button 
                          onClick={() => toggleCard(idx)}
                          className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 hover:text-blue-900 transition-colors flex items-center justify-center gap-2 group"
                        >
                          {expandedCard === idx ? (
                            <>Hide Curriculum <ChevronUp size={16} /></>
                          ) : (
                            <>View Detailed Curriculum <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" /></>
                          )}
                        </button>
                      </div>

                      <AnimatePresence>
                        {expandedCard === idx && card.details && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="bg-gray-50 border-t border-gray-100"
                          >
                            <div className="p-8 pt-4 space-y-8">
                              <div className="flex items-center justify-center">
                                <span className="bg-white border border-gray-200 px-4 py-1 rounded-full text-xs font-bold text-gray-400 uppercase tracking-widest">Full Syllabus</span>
                              </div>
                              
                              {card.details.map((section: any, sIdx: number) => (
                                <div key={sIdx}>
                                  <h4 className={`text-lg font-bold mb-3 flex items-center gap-2 ${card.color}`}>
                                    <span className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-gray-500 shadow-sm">{sIdx + 1}</span>
                                    {section.title}
                                  </h4>
                                  <ul className="space-y-2 ml-8 border-l-2 border-gray-200 pl-4">
                                    {section.points.map((pt: string, pIdx: number) => (
                                      <li key={pIdx} className="text-sm text-gray-600 leading-relaxed relative">
                                        <span className="absolute -left-[21px] top-2 w-2 h-2 rounded-full bg-gray-300"></span>
                                        {pt}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">Curriculum coming soon!</p>
                  </div>
                )}
              </div>

              {CURRICULUM_DATA[activeTab]?.find((card: any) => card.isCoding) && (
                <div className="mt-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold uppercase tracking-wide">
                      <Rocket size={14} />
                      Future Skills
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>
                  </div>

                  {(() => {
                    const codingCard = CURRICULUM_DATA[activeTab].find((card: any) => card.isCoding);
                    return (
                      <div className={`bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-sm border border-purple-100 hover:shadow-lg transition-all duration-300 overflow-hidden ${expandedCard === 'coding' ? 'ring-2 ring-purple-200' : ''}`}>
                        <div className="p-8">
                          <div className="flex flex-col md:flex-row md:items-start gap-6">
                            <div className="flex items-center gap-4 md:w-1/3">
                              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
                                <Code size={28} className="text-purple-600" />
                              </div>
                              <div>
                                <h3 className="text-2xl font-bold text-gray-800">{codingCard.subject}</h3>
                                <p className="text-sm text-purple-600 font-medium mt-1">{codingCard.tagline}</p>
                              </div>
                            </div>

                            <div className="md:w-2/3">
                              <ul className="grid sm:grid-cols-2 gap-3">
                                {codingCard.summary.map((topic: string, i: number) => (
                                  <li key={i} className="flex items-start gap-3 text-gray-600">
                                    <CheckCircle size={18} className="text-purple-500 mt-0.5 shrink-0" />
                                    <span className="text-sm font-medium">{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {codingCard.outcomes && (
                            <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-rose-50 rounded-xl border border-yellow-200">
                              <h4 className="text-sm font-bold text-yellow-800 mb-3 flex items-center gap-2">
                                <span className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs">
                                  <Award size={12} className="text-white" />
                                </span>
                                What Your Child Will Achieve
                              </h4>
                              <ul className="grid sm:grid-cols-3 gap-2">
                                {codingCard.outcomes.map((outcome: string, i: number) => (
                                  <li key={i} className="flex items-center gap-2 text-sm text-yellow-900">
                                    <CheckCircle size={16} className="text-yellow-500 shrink-0" />
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <button 
                            onClick={() => setExpandedCard(expandedCard === 'coding' ? null : 'coding')}
                            className="w-full mt-6 py-3 rounded-xl border border-purple-200 text-purple-700 font-bold text-sm hover:bg-purple-50 transition-colors flex items-center justify-center gap-2 group"
                          >
                            {expandedCard === 'coding' ? (
                              <>Hide Curriculum <ChevronUp size={16} /></>
                            ) : (
                              <>View Detailed Curriculum <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" /></>
                            )}
                          </button>
                        </div>

                        <AnimatePresence>
                          {expandedCard === 'coding' && codingCard.details && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: "easeInOut" }}
                              className="bg-purple-50/50 border-t border-purple-100"
                            >
                              <div className="p-8 pt-4 space-y-8">
                                <div className="flex items-center justify-center">
                                  <span className="bg-white border border-purple-200 px-4 py-1 rounded-full text-xs font-bold text-purple-400 uppercase tracking-widest">Full Syllabus</span>
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-8">
                                  {codingCard.details.map((section: any, sIdx: number) => (
                                    <div key={sIdx}>
                                      <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-purple-600">
                                        <span className="w-6 h-6 rounded-full bg-white border border-purple-200 flex items-center justify-center text-xs text-purple-500 shadow-sm">{sIdx + 1}</span>
                                        {section.title}
                                      </h4>
                                      <ul className="space-y-2 ml-8 border-l-2 border-purple-200 pl-4">
                                        {section.points.map((pt: string, pIdx: number) => (
                                          <li key={pIdx} className="text-sm text-gray-600 leading-relaxed relative">
                                            <span className="absolute -left-[21px] top-2 w-2 h-2 rounded-full bg-purple-300"></span>
                                            {pt}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })()}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

            {/* Copy the entire curriculum tab/card system from main page */}
            {/* Import CURRICULUM_DATA at top: import { CURRICULUM_DATA } from '@/app/curriculum'; */}
            {/* Add activeTab and expandedCard state at component level */}
            {/* Paste the full curriculum section code here */}
        </div>
        </section>

        {/* Course Plans Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Choose Your Plan
              </h2>
              <p className="text-xl text-gray-600">Pick the perfect plan for your child</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-8 overflow-x-auto pb-2 no-scrollbar">
              <div className="flex gap-1 p-1 bg-gray-100 rounded-full min-w-max">
                {Object.values(BATCH_PLANS).map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setActivePlan(plan.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                      activePlan === plan.id
                        ? 'bg-blue-950 text-white shadow-md'
                        : 'text-gray-500 hover:text-blue-900 hover:bg-white'
                    }`}
                  >
                    {plan.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Plan Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlan}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {(() => {
                  const plan = BATCH_PLANS[activePlan as keyof typeof BATCH_PLANS];
                  return (
                    <div className={`rounded-2xl border-2 overflow-hidden ${
                      plan.id === 'elite' ? 'border-orange-400 bg-gradient-to-br from-orange-50 to-red-50' :
                      plan.id === 'lifeskills' ? 'border-purple-400 bg-gradient-to-br from-purple-50 to-indigo-50' :
                      'border-gray-200 bg-white'
                    }`}>
                      {/* Badge */}
                      {'badge' in plan && plan.badge && (
                        <div className={`text-center py-2 font-bold text-sm text-white ${
                          plan.id === 'elite' ? 'bg-gradient-to-r from-orange-600 to-red-600' :
                          'bg-gradient-to-r from-purple-600 to-indigo-600'
                        }`}>
                          {plan.badge}
                        </div>
                      )}

                      <div className="p-8">
                        {/* Price */}
                        <div className="text-center mb-6">
                          <div className="flex items-center justify-center gap-3 mb-2">
                            <span className="text-2xl text-gray-400 line-through">₹{plan.originalPrice.toLocaleString()}</span>
                            <span className="text-4xl font-extrabold text-blue-950">₹{plan.price.toLocaleString()}</span>
                            <span className="text-sm font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">{plan.discount}</span>
                          </div>
                          <p className="text-sm text-gray-500">You save ₹{plan.savings.toLocaleString()} • {plan.emi}</p>
                        </div>

                        {/* Extras */}
                        {'extras' in plan && plan.extras && (
                          <div className="mb-6">
                            {plan.extras.map((extra: string, i: number) => (
                              <div key={i} className="text-center">
                                <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                                  plan.id === 'elite' ? 'bg-green-100 text-green-800' : 'bg-green-100 text-green-800'
                                }`}>
                                  {extra}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Features */}
                        <div className="bg-white/80 rounded-xl p-6 mb-6">
                          <h3 className="font-bold text-gray-900 mb-4">What's Included:</h3>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {plan.features.map((feature, i) => (
                              <div key={i} className="flex items-start gap-2">
                                {'value' in feature && feature.value ? (
                                  <>
                                    <CheckCircle size={18} className="text-green-600 mt-0.5 shrink-0" />
                                    <span className="text-sm text-gray-700">
                                      <strong>{feature.label}:</strong> {feature.value}
                                    </span>
                                  </>
                                ) : feature.included ? (
                                  <>
                                    <CheckCircle size={18} className="text-green-600 mt-0.5 shrink-0" />
                                    <span className="text-sm text-gray-700">{feature.label}</span>
                                  </>
                                ) : (
                                  <>
                                    <span className="w-[18px] h-[18px] mt-0.5 shrink-0 flex items-center justify-center">
                                      <span className="w-3 h-0.5 bg-gray-300 rounded"></span>
                                    </span>
                                    <span className="text-sm text-gray-400">{feature.label}</span>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Timer */}
                        {!isLoading && plan.id === 'lifeskills' && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center mb-6">
                            <p className="text-red-800 font-bold text-sm mb-1">⏰ Offer expires in:</p>
                            <div className="text-2xl font-mono font-bold text-red-600">
                              {String(timeRemaining.hours).padStart(2, '0')}:
                              {String(timeRemaining.minutes).padStart(2, '0')}:
                              {String(timeRemaining.seconds).padStart(2, '0')}
                            </div>
                          </div>
                        )}

                        {/* CTA */}
                        <div className="text-center">
                          <Link
                            href={`/admission?plan=${plan.id}`}
                            className={`inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all ${
                              plan.id === 'elite' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white' :
                              plan.id === 'lifeskills' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' :
                              'bg-blue-950 text-white'
                            }`}
                          >
                            Enroll Now — ₹{plan.price.toLocaleString()} <ArrowRight size={20} />
                          </Link>
                          
                          {plan.id === 'lifeskills' && (
                            <p className="text-sm text-gray-500 mt-3">
                              Or get it <span className="font-bold text-green-600">FREE</span> with{' '}
                              <button onClick={() => setActivePlan('elite')} className="text-orange-600 font-bold underline">
                                Elite Learning
                              </button>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Common Questions
            </h2>
            <p className="text-xl text-gray-600">Everything you need to know</p>
            </div>

            <FAQList />
        </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Don't Let Your Child Fall Behind
            </h2>
            <p className="text-xl text-orange-100 mb-8">
            Join 500+ parents who chose SkillSnap for their child's success
            </p>
            
            {!isLoading && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 inline-block">
                <p className="text-sm mb-2">⏰ Offer expires in:</p>
                <div className="text-4xl font-mono font-bold">
                {String(timeRemaining.hours).padStart(2, '0')}:
                {String(timeRemaining.minutes).padStart(2, '0')}:
                {String(timeRemaining.seconds).padStart(2, '0')}
                </div>
            </div>
            )}

            <a
            href="#hero"
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all"
            >
            Reserve Your Seat Now <ArrowRight size={24} />
            </a>
            
            <p className="text-sm text-orange-200 mt-6">
            💳 100% Secure Payment • 7-Day Money Back Guarantee
            </p>
        </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 py-10 text-gray-400 text-center">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2026 SkillSnap Learning Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
                </Link>
                <Link href="/terms-of-use" className="hover:text-white transition-colors">
                Terms of Use
                </Link>
            </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-800">
            <a 
                href="tel:+919217374255"
                className="text-orange-400 hover:text-orange-300 font-semibold"
            >
                📞 +91 93119 33961
            </a>
            <span className="mx-3 text-gray-600">|</span>
            <a 
                href="mailto:info@skillsnaplearning.com"
                className="text-orange-400 hover:text-orange-300"
            >
                info@skillsnaplearning.com
            </a>
            </div>
        </div>
        </footer>
    </div>
  );
}