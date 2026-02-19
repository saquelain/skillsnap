'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getClassData } from '@/app/classes-data';
import { CURRICULUM_DATA } from '@/app/curriculum';
import { getClassSeoData } from '@/app/classes-seo-data';
import { 
  CheckCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Award,
  Users,
  Sparkles,
  TrendingUp,
  Quote,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Code,
  Rocket,
} from 'lucide-react';

const HERO_IMAGES = [
  '/parents-teaching-child.png',
  // Add more image paths here later
  // '/hero-image-2.png',
  // '/hero-image-3.png',
];

// ===================================
// TESTIMONIALS DATA (from batch page)
// ===================================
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

// ===================================
// PRICING PLANS DATA
// ===================================
const PRICING_PLANS = {
  basic: {
    id: 'basic',
    name: 'Basic Learning',
    price: 7999,
    originalPrice: 12999,
    discount: '38% OFF',
    features: [
      'English, Maths, Science',
      'Weekly & Monthly Tests',
      'On-Time Helpdesk Support',
      'Class Notes & Materials'
    ]
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced Learning',
    price: 17999,
    originalPrice: 29999,
    discount: '40% OFF',
    features: [
      'All Basic features',
      'Social Studies included (4 subjects)',
      'Daily Tests',
      'Downloadable Study Materials',
      '24×7 Doubt Support',
      'Career Counselling (Every 6 months)'
    ]
  },
  elite: {
    id: 'elite',
    name: 'Elite Learning',
    price: 23999,
    originalPrice: 39999,
    discount: '40% OFF',
    badge: '⭐ Best Value',
    features: [
      'All Advanced features',
      'Coding & Future Tech Skills',
      'Premium Notes & Materials',
      'Career Counselling (Every 3 months)',
      'Parent Dashboard & Live App',
      '🎁 Life Skills Bundle FREE (₹34,000 value)'
    ]
  }
};

// ===================================
// HELPER COMPONENTS
// ===================================

// Reusable FadeIn animation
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

// X Icon for social media
const XIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// ===================================
// TESTIMONIALS CAROUSEL COMPONENT
// ===================================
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
  );
}

// ===================================
// MAIN PAGE COMPONENT
// ===================================
export default function ClassLandingPage() {
  const params = useParams();
  const rawClassNumber = params?.classNumber as string;
  
  // Extract number from "class-6-cbse-online-tuition" format
  const classNumber = rawClassNumber?.match(/^(\d+)$/)
    ? rawClassNumber
    : rawClassNumber?.match(/class-(\d+)-/)?.[1] || '6';
  
  // Get class-specific data
  const classData = getClassData(classNumber);
  const classSeoData = getClassSeoData(classNumber);
  const curriculumData = CURRICULUM_DATA[`Class ${classNumber}`] || [];
  
  // State management
  const [expandedCurriculumCard, setExpandedCurriculumCard] = useState<number | string | null>(null);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [expandedAccordionIndex, setExpandedAccordionIndex] = useState<number | null>(null);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  const [formData, setFormData] = useState({ name: '', phone: '', email: '', class: classNumber, board: '', stateBoardName: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: '', text: '' });
  const [formHighlight, setFormHighlight] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSelectChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormMessage({ type: '', text: '' });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          message: `Class ${formData.class} inquiry`,
          source: 'class_landing_page',
          board: formData.board || undefined,
          stateBoardName: formData.board === 'State Board' && formData.stateBoardName
            ? formData.stateBoardName
            : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      setFormData({ name: '', phone: '', email: '', class: classNumber, board: '', stateBoardName: '' });
      setIsSubmitting(false);
      setFormMessage({ type: 'success', text: data.message || 'Thank you! We will contact you soon.' });
    } catch (error: any) {
      setIsSubmitting(false);
      setFormMessage({ type: 'error', text: error.message || 'Failed to submit. Please try again.' });
    }
  };

  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      setFormHighlight(true);
      setTimeout(() => setFormHighlight(false), 2000);
    }, 500);
  };

  useEffect(() => {
    if (HERO_IMAGES.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentHeroImage(prev => (prev + 1) % HERO_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  

  const classNames: Record<string, string> = {
    '6': 'Class 6',
    '7': 'Class 7',
    '8': 'Class 8',
    '9': 'Class 9',
    '10': 'Class 10',
  };

  const className = classNames[classNumber] || 'Class 6';

  const toggleCurriculumCard = (index: number) => {
    setExpandedCurriculumCard(expandedCurriculumCard === index ? null : index);
  };

  const toggleFaq = (index: number) => {
    setExpandedFaqIndex(expandedFaqIndex === index ? null : index);
  };

  const socialLinks = [
    { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61586000617763", label: "Facebook", hoverColor: "hover:bg-blue-600" },
    { Icon: Instagram, href: "https://www.instagram.com/skillsnaplearning", label: "Instagram", hoverColor: "hover:bg-pink-600" },
    { Icon: XIcon, href: "https://x.com/skillsnaplearn", label: "X", hoverColor: "hover:bg-black" },
    { Icon: Linkedin, href: "https://www.linkedin.com/company/110972038/admin/dashboard", label: "LinkedIn", hoverColor: "hover:bg-blue-700" },
    { Icon: Youtube, href: "https://www.youtube.com/channel/UCgdNjvZRmcMK5dgc0sv6Q-w", label: "YouTube", hoverColor: "hover:bg-red-600" },
  ];

  return (
    <div className="min-h-screen bg-white font-poppins text-gray-800 overflow-x-hidden">
      
      {/* Navbar */}
      <Navbar activePage="home" ctaText="Enroll Now" ctaHref={`/admission?plan=elite&class=${classNumber}`} />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 via-purple-50 to-white">
        {/* Decorative blurs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-orange-100 rounded-full blur-3xl opacity-40 pointer-events-none max-w-[50vw]" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-40 pointer-events-none max-w-[50vw]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left: Content */}
            <div>
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6">
                  <Sparkles size={16} />
                  {className} CBSE Online Tuition
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-6 leading-tight">
                  {classSeoData.heroHeading}
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  {classData.hero.description}
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-bold mb-8">
                  <CheckCircle size={16} />
                  Exclusively for CBSE Students
                </div>
              </FadeIn>

              {/* Stats Grid */}
              <FadeIn delay={0.4}>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {classData.hero.stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="bg-white rounded-xl p-4 shadow-md border border-gray-100"
                    >
                      <div className="text-3xl font-extrabold text-orange-600 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FadeIn>

              {/* Trust Pills */}
              <FadeIn delay={0.6}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    { icon: "⭐", text: "4.8/5 Rating" },
                    { icon: "🎓", text: "10,000+ Students" },
                    { icon: "✅", text: "CBSE Aligned" },
                    { icon: "🕐", text: "24×7 Support" },
                  ].map((pill, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-700 shadow-sm"
                    >
                      <span>{pill.icon}</span>
                      <span className="font-medium">{pill.text}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>

              
            </div>

            {/* Right: Image Slider + Form */}
            <div className="flex flex-col gap-6">

              {/* Image Slider */}
              <FadeIn delay={0.3}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentHeroImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={HERO_IMAGES[currentHeroImage]}
                        alt={`${className} CBSE Online Tuition - Student Learning`}
                        width={1200}
                        height={900}
                        className="w-full h-full object-cover"
                        priority
                        quality={90}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-6 right-6 bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 z-10"
                  >
                    <Award size={20} className="text-orange-600" />
                    <span className="font-bold text-sm text-gray-800">Top Scorer</span>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-6 left-6 bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 z-10"
                  >
                    <Code size={20} className="text-purple-600" />
                    <span className="font-bold text-sm text-gray-800">Future Ready</span>
                  </motion.div>

                  {/* Dot indicators */}
                  {HERO_IMAGES.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                      {HERO_IMAGES.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentHeroImage(i)}
                          className={`rounded-full transition-all duration-300 ${
                            i === currentHeroImage
                              ? 'w-6 h-2 bg-white'
                              : 'w-2 h-2 bg-white/50'
                          }`}
                          aria-label={`Go to slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </FadeIn>

              {/* Contact Form */}
              <FadeIn delay={0.5}>
                <div
                  id="contact-form"
                  className={`bg-white p-6 rounded-2xl shadow-xl border scroll-mt-24 transition-all duration-500 ${
                    formHighlight
                      ? 'border-orange-500 ring-4 ring-orange-300 ring-opacity-50 shadow-2xl shadow-orange-200'
                      : 'border-gray-100'
                  }`}
                >
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-900">
                    <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
                    Get a Call Back
                  </h3>
                  <form className="space-y-3" onSubmit={handleFormSubmit}>
                    {formMessage.text && (
                      <div className={`p-3 rounded-lg text-sm ${
                        formMessage.type === 'success'
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-red-100 text-red-700 border border-red-200'
                      }`}>
                        {formMessage.text}
                      </div>
                    )}

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Student's/Parent's Name *"
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number (WhatsApp preferred) *"
                      required
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit mobile number"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address (optional)"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    />

                    <select
                      name="class"
                      value={formData.class}
                      onChange={handleSelectChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                    >
                      <option value="">Select Student's Class *</option>
                      <option value="6">Class 6</option>
                      <option value="7">Class 7</option>
                      <option value="8">Class 8</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                    </select>

                    <select
                      name="board"
                      value={formData.board}
                      onChange={handleSelectChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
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
                        onChange={handleInputChange}
                        placeholder="Enter your state board name (optional)"
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all disabled:opacity-50"
                      />
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Submitting...' : 'Request Call Back'}
                    </button>

                    <p className="text-xs text-center text-gray-400">
                      Our counselors will call you within 24 hours.
                    </p>
                  </form>
                </div>
              </FadeIn>

            </div>
          </div>
        </div>
      </section>

      {/* School Curriculum Section */}
      <section className="py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                What Your Child Will Learn in {className}
              </h2>
              <p className="text-lg text-gray-600">Complete CBSE curriculum + Future Tech Skills</p>
            </FadeIn>
          </div>

          <FadeIn delay={0.1}>
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-full shadow-lg">
                <Award size={20} />
                <span className="font-bold text-lg">SkillSnap Career Accelerator</span>
              </div>
            </div>
          </FadeIn>

          {/* Academic Subjects Grid */}
          <div className="grid md:grid-cols-2 gap-6 items-start mb-8">
            {curriculumData.filter((card: any) => !card.isCoding).length > 0 ? (
              curriculumData.filter((card: any) => !card.isCoding).map((card: any, idx: number) => (
                <FadeIn key={idx} delay={0.1 * idx}>
                  <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden ${expandedCurriculumCard === idx ? 'ring-2 ring-orange-100' : ''}`}>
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
                        onClick={() => toggleCurriculumCard(idx)}
                        className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 hover:text-blue-900 transition-colors flex items-center justify-center gap-2 group"
                      >
                        {expandedCurriculumCard === idx ? (
                          <>Hide Curriculum <ChevronUp size={16} /></>
                        ) : (
                          <>View Detailed Curriculum <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" /></>
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {expandedCurriculumCard === idx && card.details && (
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
                </FadeIn>
              ))
            ) : (
              <div className="col-span-2 text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">Curriculum coming soon!</p>
              </div>
            )}
          </div>

          {/* Coding Section */}
          {curriculumData.find((card: any) => card.isCoding) && (
            <FadeIn delay={0.3}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold uppercase tracking-wide">
                    <Rocket size={14} />
                    Future Skills
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>
                </div>

                {(() => {
                  const codingCard = curriculumData.find((card: any) => card.isCoding);
                  return (
                    <div className={`bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-sm border border-purple-100 hover:shadow-lg transition-all duration-300 overflow-hidden ${expandedCurriculumCard === 'coding' ? 'ring-2 ring-purple-200' : ''}`}>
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
                          onClick={() => setExpandedCurriculumCard(expandedCurriculumCard === 'coding' ? null : 'coding')}
                          className="w-full mt-6 py-3 rounded-xl border border-purple-200 text-purple-700 font-bold text-sm hover:bg-purple-50 transition-colors flex items-center justify-center gap-2 group"
                        >
                          {expandedCurriculumCard === 'coding' ? (
                            <>Hide Curriculum <ChevronUp size={16} /></>
                          ) : (
                            <>View Detailed Curriculum <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" /></>
                          )}
                        </button>
                      </div>

                      <AnimatePresence>
                        {expandedCurriculumCard === 'coding' && codingCard.details && (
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
            </FadeIn>
          )}
        </div>
      </section>

      {/* Why Students Love SkillSnap Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Image */}
            <FadeIn>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/student-watching-laptop.jpg"
                  alt={`${className} CBSE Online Classes - Why Students Love SkillSnap`}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover"
                  quality={90}
                />
              </div>
            </FadeIn>

            {/* Right: Content */}
            <FadeIn delay={0.2}>
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-6">
                  Why Students Love SkillSnap
                </h2>
                
                <ul className="space-y-5">
                  {[
                    { icon: "🎯", text: "Live classes with expert CBSE teachers" },
                    { icon: "📱", text: "Access on any device, anytime" },
                    { icon: "🔁", text: "Recorded classes available for 48 hours" },
                    { icon: "🏆", text: "Olympiad preparation included" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-gray-700">
                      <span className="text-3xl flex-shrink-0">{item.icon}</span>
                      <span className="text-lg font-medium mt-1">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Our Prices
              </h2>
              <p className="text-xl text-gray-600">Choose the perfect plan for your child</p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <FadeIn delay={0}>
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{PRICING_PLANS.basic.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">Perfect start for academics</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-blue-950">₹{PRICING_PLANS.basic.price.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm">/year</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 line-through text-sm">₹{PRICING_PLANS.basic.originalPrice.toLocaleString()}</span>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PRICING_PLANS.basic.discount}</span>
                    </div>
                  </div>

                  <Link
                    href={`/admission?plan=basic&class=${classNumber}`}
                    className="block w-full text-center py-3 mb-6 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Enroll Now
                  </Link>

                  <div className="border-t border-gray-100 pt-6">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">What's included</p>
                    <ul className="space-y-3">
                      {PRICING_PLANS.basic.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Advanced Plan */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{PRICING_PLANS.advanced.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">Complete academic support</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-blue-950">₹{PRICING_PLANS.advanced.price.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm">/year</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 line-through text-sm">₹{PRICING_PLANS.advanced.originalPrice.toLocaleString()}</span>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PRICING_PLANS.advanced.discount}</span>
                    </div>
                  </div>

                  <Link
                    href={`/admission?plan=advanced&class=${classNumber}`}
                    className="block w-full text-center py-3 mb-6 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Enroll Now
                  </Link>

                  <div className="border-t border-gray-100 pt-6">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Everything in Basic, plus</p>
                    <ul className="space-y-3">
                      {PRICING_PLANS.advanced.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Elite Plan (Recommended) */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-400 overflow-hidden relative">
                <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white text-center py-2.5 font-bold text-sm tracking-wide">
                  {PRICING_PLANS.elite.badge}
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{PRICING_PLANS.elite.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">Complete learning + future skills</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-blue-950">₹{PRICING_PLANS.elite.price.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm">/year</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 line-through text-sm">₹{PRICING_PLANS.elite.originalPrice.toLocaleString()}</span>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{PRICING_PLANS.elite.discount}</span>
                    </div>
                  </div>

                  <Link
                    href={`/admission?plan=elite&class=${classNumber}`}
                    className="block w-full text-center py-3 mb-6 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:shadow-lg transition-all"
                  >
                    Enroll Now
                  </Link>

                  <div className="border-t border-orange-100 pt-6 bg-orange-50/30">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Everything in Advanced, plus</p>
                    <ul className="space-y-3">
                      {PRICING_PLANS.elite.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle size={16} className="text-orange-500 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CTA below pricing */}
          <FadeIn delay={0.3}>
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">Not sure which plan is right? Let us help!</p>
              <Link
                href={`/classes/class-${classNumber}-cbse-online-tuition#contact-form`}
                className="inline-flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition-colors"
              >
                Talk to Our Expert <ArrowRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                What Parents & Students Say
              </h2>
              <p className="text-xl text-gray-600">Real feedback from SkillSnap families</p>
            </FadeIn>
          </div>

          <FadeIn delay={0.1}>
            <TestimonialsCarousel />
          </FadeIn>

          {/* Social Proof Stats */}
          <FadeIn delay={0.2}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-extrabold text-orange-600 mb-2">10,000+</div>
                <div className="text-sm text-gray-600">Students Enrolled</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-extrabold text-orange-600 mb-2">95%</div>
                <div className="text-sm text-gray-600">Parent Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-extrabold text-orange-600 mb-2">85%</div>
                <div className="text-sm text-gray-600">Grade Improvement</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-extrabold text-orange-600 mb-2">24×7</div>
                <div className="text-sm text-gray-600">Expert Support</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEO Accordion Section */}
      {classSeoData.accordionSections.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            {classSeoData.sectionIntro && (
            <FadeIn>
              <div className="mb-10 text-center">
                <h2 className="text-2xl lg:text-3xl font-bold text-blue-950 mb-4">
                  {classSeoData.sectionIntro.title}
                </h2>
                <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  {classSeoData.sectionIntro.description}
                </p>
              </div>
            </FadeIn>
          )}
            <FadeIn>
              {/* Section Title */}
              <h2 className="text-2xl lg:text-3xl font-bold text-blue-950 mb-6 text-center">
                {classSeoData.accordionSections[0].title}
              </h2>

              {/* Preview text - always visible */}
              {classSeoData.accordionSections[0].description && (
                <p className="text-gray-700 leading-relaxed mb-4">
                  {classSeoData.accordionSections[0].description}
                </p>
              )}

              {/* Second section preview - partially visible with blur */}
              {expandedAccordionIndex === null && classSeoData.accordionSections[1] && (
                <div className="relative">
                  <div className="space-y-2">
                    {classSeoData.accordionSections[1].description && (
                      <p className="text-gray-500 leading-relaxed text-sm">
                        {classSeoData.accordionSections[1].description}
                      </p>
                    )}
                    {classSeoData.accordionSections[1].bullets?.slice(0, 2).map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-gray-500">
                        <CheckCircle size={16} className="text-orange-300 mt-1 shrink-0" />
                        <span className="text-sm">{bullet}</span>
                      </div>
                    ))}
                  </div>
                  {/* Blur overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
                </div>
              )}

              {/* Expandable content */}
              <AnimatePresence>
                {expandedAccordionIndex === 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-8 mt-4">
                      {classSeoData.accordionSections.slice(1).map((section, i) => (
                        <div key={i}>
                          <h3 className="text-lg font-bold text-blue-950 mb-3">
                            {section.title}
                          </h3>

                          {section.description && (
                            <p className="text-gray-700 leading-relaxed mb-3">
                              {section.description}
                            </p>
                          )}

                          {section.bullets && section.bullets.length > 0 && (
                            <ul className="space-y-2 mb-3">
                              {section.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-2.5 text-gray-700">
                                  <CheckCircle size={16} className="text-orange-500 mt-1 shrink-0" />
                                  <span className="text-sm">{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {section.subsections && section.subsections.map((sub, sIdx) => (
                            <div key={sIdx} className="mt-2 space-y-2">
                              {sub.description && (
                                <p className="text-gray-700 leading-relaxed">{sub.description}</p>
                              )}
                              {sub.bullets && sub.bullets.length > 0 && (
                                <ul className="space-y-2">
                                  {sub.bullets.map((bullet, bIdx) => (
                                    <li key={bIdx} className="flex items-start gap-2.5 text-gray-700">
                                      <CheckCircle size={16} className="text-orange-500 mt-1 shrink-0" />
                                      <span className="text-sm">{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Read More / Read Less toggle */}
              <button
                onClick={() => setExpandedAccordionIndex(expandedAccordionIndex === 0 ? null : 0)}
                className="mt-6 mx-auto flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-full text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                {expandedAccordionIndex === 0 ? (
                  <>Read Less <ChevronUp size={16} /></>
                ) : (
                  <>Read More <ChevronDown size={16} /></>
                )}
              </button>
            </FadeIn>
          </div>
        </section>
      )}

      {/* FAQs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <FadeIn>
              <h2 className="text-3xl lg:text-4xl font-bold text-blue-950 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">Everything you need to know</p>
            </FadeIn>
          </div>

          <div className="space-y-4">
            {classSeoData.faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: expandedFaqIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0"
                    >
                      <ChevronDown size={20} className="text-gray-600" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {expandedFaqIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 text-gray-700 bg-gray-50">
                          <p className="leading-relaxed">{faq.a}</p>
                          
                          {/* CTA for last FAQ */}
                          {faq.cta && (
                            <div className="mt-4 pt-4 border-t border-gray-200">
                              <Link
                                href={`/classes/class-${classNumber}-cbse-online-tuition#contact-form`}
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                              >
                                Book Free Consultation <ArrowRight size={16} />
                              </Link>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Additional CTA */}
          <FadeIn delay={0.3}>
            <div className="mt-12 text-center p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-950 mb-3">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6">
                Our expert counselors are here to help you make the best decision for your child.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href={`/classes/class-${classNumber}-cbse-online-tuition#contact-form`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  <Phone size={20} />
                  Talk to Expert
                </Link>
                <Link
                  href={`/admission?plan=elite&class=${classNumber}`}
                  className="inline-flex items-center gap-2 bg-blue-950 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  Enroll Now <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Child's {className} Journey?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Join 10,000+ students already excelling with SkillSnap
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <p className="text-orange-200 text-sm mb-1">Starting from</p>
                <p className="text-4xl font-bold">₹{PRICING_PLANS.basic.price.toLocaleString()}/-</p>
                <p className="text-orange-200 text-sm">Multiple plans available</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/admission?plan=elite&class=${classNumber}`}
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all"
              >
                <span>Enroll Now</span>
                <Sparkles size={24} />
              </Link>
              <Link
                href={`/classes/class-${classNumber}-cbse-online-tuition#contact-form`}
                className="inline-flex items-center gap-2 bg-blue-950 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all"
              >
                <Phone size={24} />
                <span>Talk to Expert</span>
              </Link>
            </div>

            <p className="text-sm text-orange-200 mt-6">
              💳 100% Secure Payment • Flexible EMI Options Available
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 pt-20 pb-10 text-gray-400">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
            
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <Image 
                  src="/skillsnaplogotransparent.png" 
                  alt="SkillSnap Logo" 
                  width={350}
                  height={150}
                  className="h-32 w-auto object-contain -ml-2"
                />
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed mx-auto md:mx-0 mb-6">
                India's leading online learning platform for Class 6-10 students combining school academics with future tech skills like coding.
              </p>
              
              <div className="flex items-center justify-center md:justify-start gap-3">
                {socialLinks.map((social, idx) => {
                  const IconComponent = social.Icon;
                  return (
                    
                    <a  key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white ${social.hoverColor} transition-all duration-300 hover:scale-110 hover:-translate-y-1`}
                    >
                      <IconComponent size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="/students" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Users size={16} className="text-orange-500"/>
                    <span>Student's Corner</span>
                  </Link>
                </li>
                <li>
                  <Link href="/parents" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Users size={16} className="text-orange-500"/>
                    <span>Parent's Corner</span>
                  </Link>
                </li>
                <li>
                  <Link href="/courses" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Award size={16} className="text-orange-500"/>
                    <span>Our Courses</span>
                  </Link>
                </li>
                <li>
                  <Link href="/#contact-form" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Phone size={16} className="text-orange-500"/>
                    <span>Contact Us</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">Get in Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start justify-center md:justify-start gap-3">
                  <Mail size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
                  <a href="mailto:info@skillsnaplearning.com" className="hover:text-orange-400 transition-colors">
                    info@skillsnaplearning.com
                  </a>
                </li>
                <li className="flex items-start justify-center md:justify-start gap-3">
                  <Phone size={18} className="text-orange-500 mt-0.5" />
                  <a href="tel:+919217374255" className="hover:text-orange-400 transition-colors">
                    +91 9217374255
                  </a>
                </li>
                <li className="flex items-start justify-center md:justify-start gap-3">
                  <MapPin size={18} className="text-orange-500 mt-0.5" />
                  <span>Gurgaon, Haryana</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; 2026 Skillsnap Learning Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-use" className="hover:text-orange-400 transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
      
    </div>
  );
}