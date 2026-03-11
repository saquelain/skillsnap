'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import { 
  ArrowLeft,
  User,
  Users,
  MapPin,
  Laptop,
  CheckCircle,
  Sparkles,
  GraduationCap,
  Shield,
  Clock,
  Award,
  Loader2
} from 'lucide-react';

import {
  AdmissionFormData,
  AdmissionSubmitResponse,
  PaymentVerifyResponse,
  RazorpayPaymentResponse,
  FormMessage,
  SubmitStep
} from './types';

// =====================================
// Constants
// =====================================

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const INITIAL_FORM_DATA: AdmissionFormData = {
  planType: 'elite',
  student: {
    name: '',
    dateOfBirth: '',
    gender: '',
    class: '',
    schoolName: '',
    board: '',
    phone: '',
  },
  parent: {
    name: '',
    relationship: '',
    phone: '',
    email: '',
    whatsappPhone: '',
  },
  address: {
    street: '',
    city: '',
    state: '',
    pincode: '',
  },
  technology: {
    device: '',
    internetAvailability: '',
  },
  declaration: false,
};

// =====================================
// Helper Components
// =====================================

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

function AdmissionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlPlan = (searchParams?.get('plan') || 'elite') as 'basic' | 'advanced' | 'elite' | 'lifeskills' | 'coding';
  
  // Plan configurations
  const PLAN_CONFIG = {
    advanced: { name: 'Advanced Learning', fixedPrice: null, originalPrice: null },
    elite: { name: 'Elite Learning', fixedPrice: null, originalPrice: null },
    lifeskills: { name: 'Life Skills Growth Bundle', fixedPrice: 15300, originalPrice: 34000 },
    coding: { name: 'Web Development & Digital Creation', fixedPrice: 9999, originalPrice: 17999 },
  };

  const PLAN_PRICE_TABLE = {
    advanced: {
      '6-8': {
        full: { amount: 22999, originalAmount: 44999 },
        partial: { amount: 26999, originalAmount: 44999, installment: 5400, installmentMonths: 5 },
      },
      '9-10': {
        full: { amount: 26999, originalAmount: 44999 },
        partial: { amount: 29999, originalAmount: 44999, installment: 5400, installmentMonths: 5 },
      },
    },
    elite: {
      '6-8': {
        full: { amount: 31999, originalAmount: 59999 },
        partial: { amount: 35999, originalAmount: 59999, installment: 6000, installmentMonths: 5 },
      },
      '9-10': {
        full: { amount: 34999, originalAmount: 64999 },
        partial: { amount: 38999, originalAmount: 64999, installment: 6000, installmentMonths: 5 },
      },
    },
  };

  const getClassGroup = (studentClass: string) => {
    return ['6', '7', '8'].includes(studentClass) ? '6-8' : '9-10';
  };

  const getPlanPrice = (planType: string, studentClass: string, paymentType: string) => {
    if (planType === 'lifeskills') return { amount: 15300, originalAmount: 34000 };
    if (planType === 'coding') return { amount: 9999, originalAmount: 17999 };
    const table = PLAN_PRICE_TABLE[planType as keyof typeof PLAN_PRICE_TABLE];
    if (!table) return null;
    const classGroup = studentClass ? getClassGroup(studentClass) : '6-8';
    return (table as any)[classGroup]?.[paymentType] || null;
  };
  
  // Form State
  const [formData, setFormData] = useState<AdmissionFormData>({
    ...INITIAL_FORM_DATA,
    planType: urlPlan,
  });
  const [whatsappSame, setWhatsappSame] = useState(true);
  const [paymentType, setPaymentType] = useState<'full' | 'partial'>('full');
  const currentPriceInfo = getPlanPrice(formData.planType, formData.student.class, paymentType);
  const isClassBasedPlan = formData.planType === 'advanced' || formData.planType === 'elite';
  
  // UI State
  const [submitStep, setSubmitStep] = useState<SubmitStep>('idle');
  const [message, setMessage] = useState<FormMessage>({ type: '', text: '' });
  const selectedPlanConfig = PLAN_CONFIG[formData.planType];

  // =====================================
  // Form Handlers
  // =====================================

  const handleStudentChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      student: { ...prev.student, [name]: value }
    }));
  }, []);

  const handleParentChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      parent: { ...prev.parent, [name]: value }
    }));
  }, []);

  const handleAddressChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      address: { ...prev.address, [name]: value }
    }));
  }, []);

  const handleTechnologyChange = useCallback((field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      technology: { ...prev.technology, [field]: value }
    }));
  }, []);

  const handleDeclarationChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, declaration: e.target.checked }));
  }, []);

  const handleWhatsappSameChange = useCallback((same: boolean) => {
    setWhatsappSame(same);
    if (same) {
      setFormData(prev => ({
        ...prev,
        parent: { ...prev.parent, whatsappPhone: '' }
      }));
    }
  }, []);

  // =====================================
  // API Functions
  // =====================================

  const submitAdmissionForm = async (): Promise<AdmissionSubmitResponse> => {
    // Prepare data - if whatsapp same, use parent phone
    const submitData = {
      ...formData,
      paymentType,
      parent: {
        ...formData.parent,
        whatsappPhone: whatsappSame ? formData.parent.phone : formData.parent.whatsappPhone,
      }
    };

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/admission`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submitData),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      throw new Error(data.message || 'Failed to submit admission form');
    }

    return data;
  };

  const verifyPayment = async (
    admissionId: string,
    paymentResponse: RazorpayPaymentResponse
  ): Promise<PaymentVerifyResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/admission/verify-payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        admissionId,
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Payment verification failed');
    }

    return data;
  };

  // =====================================
  // Razorpay Integration
  // =====================================

  const openRazorpayCheckout = (admissionData: AdmissionSubmitResponse['data']) => {
    if (typeof window === 'undefined' || !window.Razorpay) {
      setMessage({ type: 'error', text: 'Payment gateway not loaded. Please refresh and try again.' });
      setSubmitStep('idle');
      return;
    }

    const options = {
      key: admissionData.razorpay.key,
      amount: admissionData.razorpay.amount,
      currency: admissionData.razorpay.currency,
      order_id: admissionData.razorpay.orderId,
      name: 'SkillSnap Learning',
      description: `Admission for Class ${admissionData.student.class}`,
      image: '/skillsnaplogotransparent.png',
      prefill: {
        name: admissionData.prefill.name,
        email: admissionData.prefill.email,
        contact: admissionData.prefill.contact,
      },
      theme: {
        color: '#0c1e3d',
      },
      handler: async (response: RazorpayPaymentResponse) => {
        // Payment successful, verify it
        setSubmitStep('verifying');
        setMessage({ type: '', text: '' });

        try {
          const verifyResponse = await verifyPayment(admissionData.admissionId, response);
          
          if (verifyResponse.success) {
            // Redirect to success page with admission ID
            router.push(`/admission/success?id=${admissionData.admissionId}`);
          } else {
            throw new Error('Payment verification failed');
          }
        } catch (error: any) {
          setMessage({ 
            type: 'error', 
            text: error.message || 'Payment verification failed. Please contact support.' 
          });
          setSubmitStep('idle');
        }
      },
      modal: {
        ondismiss: () => {
          setMessage({ type: 'error', text: 'Payment cancelled. You can try again.' });
          setSubmitStep('idle');
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  // =====================================
  // Form Submit Handler
  // =====================================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setSubmitStep('submitting');
    setMessage({ type: '', text: '' });

    try {
      // Step 1: Submit form to backend
      const response = await submitAdmissionForm();

      if (response.success) {
        // Step 2: Open Razorpay checkout
        setSubmitStep('payment');
        openRazorpayCheckout(response.data);
      } else {
        throw new Error(response.message || 'Something went wrong');
      }
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to submit. Please try again.' });
      setSubmitStep('idle');
    }
  };

  // Get button text based on current step
  const getButtonText = () => {
    switch (submitStep) {
      case 'submitting':
        return 'Processing...';
      case 'payment':
        return 'Complete Payment...';
      case 'verifying':
        return 'Verifying Payment...';
      default:
        return `Submit & Pay ₹${currentPriceInfo?.amount.toLocaleString() || '...'}`;
    }
  };

  const isSubmitting = submitStep !== 'idle';

  // =====================================
  // RENDER - Continued in Part 2
  // =====================================

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white font-poppins text-gray-800">
      
      {/* Navbar */}
      <Navbar activePage="home" showEnrollButton={false} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 w-[500px] h-[500px] bg-orange-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors mb-8"
            >
              <ArrowLeft size={18} />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6">
              <GraduationCap size={16} />
              <span>Student Admission Form</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-950 mb-4">
              SkillSnap Learning
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 mt-2">
                Student Admission Form
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-full shadow-lg mb-4">
              <Award size={20} />
              <span className="font-bold text-lg">SkillSnap Career Accelerator</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <p className="text-xl text-gray-600 mb-6">
              Empowering Students from Class 6 to 10
            </p>
          </FadeIn>

          {/* Pricing Banner */}
          <FadeIn delay={0.4}>
            <div className="bg-gradient-to-r from-blue-950 to-blue-800 text-white px-8 py-6 rounded-2xl shadow-xl max-w-3xl mx-auto">
              
              {/* Plan Selection */}
              <div className="mb-6">
                <p className="text-blue-200 text-sm mb-3 text-center">Select Your Plan</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(PLAN_CONFIG).map(([key, config]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, planType: key as any }));
                        setPaymentType('full');
                      }}
                      className={`p-4 rounded-xl transition-all ${
                        formData.planType === key
                          ? 'bg-orange-500 text-white shadow-lg scale-105'
                          : 'bg-blue-700 text-blue-200 hover:bg-blue-600'
                      }`}
                    >
                      <div className="font-bold text-sm">{config.name}</div>
                      {key === 'elite' && (
                        <div className="text-xs mt-1 bg-yellow-400 text-blue-900 px-2 py-0.5 rounded">Best Value</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Type Toggle — only for advanced/elite */}
              {isClassBasedPlan && (
                <div className="mb-6">
                  <p className="text-blue-200 text-sm mb-3 text-center">Payment Type</p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentType('full')}
                      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                        paymentType === 'full'
                          ? 'bg-orange-500 text-white shadow-lg'
                          : 'bg-blue-700 text-blue-200 hover:bg-blue-600'
                      }`}
                    >
                      Full Payment
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('partial')}
                      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                        paymentType === 'partial'
                          ? 'bg-orange-500 text-white shadow-lg'
                          : 'bg-blue-700 text-blue-200 hover:bg-blue-600'
                      }`}
                    >
                      Easy Pay
                    </button>
                  </div>
                </div>
              )}

              {/* Price Display */}
              <div className="border-t border-blue-700 pt-5">
                {isClassBasedPlan ? (
                  <>
                    {paymentType === 'full' ? (
                      <div className="text-center">
                        <p className="text-blue-300 text-sm line-through mb-1">
                          MRP ₹{currentPriceInfo?.originalAmount.toLocaleString()}
                        </p>
                        <p className="text-4xl font-bold">
                          ₹{currentPriceInfo?.amount.toLocaleString()}
                        </p>
                        <p className="text-green-300 text-sm font-semibold mt-1">
                          {currentPriceInfo ? `${Math.round((1 - currentPriceInfo.amount / currentPriceInfo.originalAmount) * 100)}% OFF` : ''}
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-4xl font-bold">
                          ₹{currentPriceInfo?.amount.toLocaleString()}
                        </p>
                        <p className="text-blue-200 text-sm mt-1">
                          Easy Pay — total amount charged upfront
                        </p>
                        <p className="text-blue-300 text-sm mt-2 line-through">
                          MRP ₹{currentPriceInfo?.originalAmount.toLocaleString()}
                        </p>
                      </div>
                    )}
                    {!formData.student.class && (
                      <p className="text-blue-300 text-xs text-center mt-3">
                        * Price shown for Class 6–8. Updates based on class selected below.
                      </p>
                    )}
                    {formData.student.class && (
                      <p className="text-green-300 text-xs text-center mt-3">
                        * Price for Class {formData.student.class} (Group {getClassGroup(formData.student.class)})
                      </p>
                    )}
                  </>
                ) : (
                  /* Fixed price for lifeskills / coding */
                  <div className="text-center">
                    <p className="text-blue-300 text-sm line-through mb-1">
                      ₹{PLAN_CONFIG[formData.planType as keyof typeof PLAN_CONFIG]?.originalPrice?.toLocaleString()}
                    </p>
                    <p className="text-4xl font-bold">
                      ₹{PLAN_CONFIG[formData.planType as keyof typeof PLAN_CONFIG]?.fixedPrice?.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="py-6 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Shield size={18} className="text-teal-600" />
              <span>100% Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock size={18} className="text-blue-600" />
              <span>Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Award size={18} className="text-orange-600" />
              <span>Certificate on Completion</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* ============================== */}
            {/* STUDENT DETAILS SECTION */}
            {/* ============================== */}
            <FadeIn>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <User size={24} />
                    Student Details
                  </h2>
                </div>
                <div className="p-6 space-y-6">
                  {/* Student Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.student.name}
                      onChange={handleStudentChange}
                      required
                      disabled={isSubmitting}
                      placeholder="Enter student's full name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
                    />
                  </div>

                  {/* Date of Birth & Gender */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Date of Birth <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.student.dateOfBirth}
                        onChange={handleStudentChange}
                        required
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-4 mt-3">
                        {['Male', 'Female', 'Other', 'Prefer not to say'].map((option) => (
                          <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="gender"
                              value={option}
                              checked={formData.student.gender === option}
                              onChange={handleStudentChange}
                              required
                              disabled={isSubmitting}
                              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Class Selection */}
<div>
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    Class (Select One) <span className="text-red-500">*</span>
  </label>
  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3">
    {['6', '7', '8', '9', '10'].map((cls) => (
      <label 
        key={cls} 
        className={`flex items-center justify-center p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
          formData.student.class === cls 
            ? 'border-blue-600 bg-blue-50 text-blue-700' 
            : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
        } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input
          type="radio"
          name="class"
          value={cls}
          checked={formData.student.class === cls}
          onChange={handleStudentChange}
          required
          disabled={isSubmitting}
          className="sr-only"
        />
        <span className="font-bold text-sm sm:text-base">Class {cls}</span>
      </label>
    ))}
  </div>
</div>

                  {/* School Name & Board */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        School Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="schoolName"
                        value={formData.student.schoolName}
                        onChange={handleStudentChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter school name"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Board of Education <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-4 mt-3">
                        {['CBSE', 'ICSE', 'State Board', 'Other'].map((option) => (
                          <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="board"
                              value={option}
                              checked={formData.student.board === option}
                              onChange={handleStudentChange}
                              required
                              disabled={isSubmitting}
                              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Student Mobile Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.student.phone}
                      onChange={handleStudentChange}
                      required
                      disabled={isSubmitting}
                      pattern="[6-9][0-9]{9}"
                      title="Please enter a valid 10-digit Indian mobile number"
                      placeholder="Enter student's 10-digit mobile number"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This will be used for student login via OTP
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* ============================== */}
            {/* PARENT/GUARDIAN DETAILS SECTION */}
            {/* ============================== */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <Users size={24} />
                    Parent / Guardian Details
                  </h2>
                </div>
                <div className="p-6 space-y-6">
                  {/* Parent Name & Relationship */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Parent / Guardian Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.parent.name}
                        onChange={handleParentChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter parent/guardian name"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Relationship with Student <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-4 mt-3">
                        {['Father', 'Mother', 'Guardian'].map((option) => (
                          <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="relationship"
                              value={option}
                              checked={formData.parent.relationship === option}
                              onChange={handleParentChange}
                              required
                              disabled={isSubmitting}
                              className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                            />
                            <span className="text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Mobile & Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Mobile Number <span className="text-red-500">*</span>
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
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.parent.email}
                        onChange={handleParentChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter email address"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-3">
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="whatsappSame"
                            checked={whatsappSame === true}
                            onChange={() => handleWhatsappSameChange(true)}
                            disabled={isSubmitting}
                            className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm text-gray-700">Same as Mobile</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="whatsappSame"
                            checked={whatsappSame === false}
                            onChange={() => handleWhatsappSameChange(false)}
                            disabled={isSubmitting}
                            className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm text-gray-700">Different</span>
                        </label>
                      </div>
                      {!whatsappSame && (
                        <input
                          type="tel"
                          name="whatsappPhone"
                          value={formData.parent.whatsappPhone}
                          onChange={handleParentChange}
                          required
                          disabled={isSubmitting}
                          pattern="[6-9][0-9]{9}"
                          title="Please enter a valid 10-digit Indian mobile number"
                          placeholder="Enter WhatsApp number"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* ============================== */}
            {/* COMMUNICATION DETAILS SECTION */}
            {/* ============================== */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <MapPin size={24} />
                    Communication Details
                  </h2>
                </div>
                <div className="p-6 space-y-6">
                  {/* Address */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Residential Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="street"
                      value={formData.address.street}
                      onChange={handleAddressChange}
                      required
                      disabled={isSubmitting}
                      rows={3}
                      placeholder="Enter complete residential address"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* City, State, Pincode */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.address.city}
                        onChange={handleAddressChange}
                        required
                        disabled={isSubmitting}
                        placeholder="Enter city"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="state"
                        value={formData.address.state}
                        onChange={handleAddressChange}
                        required
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all disabled:opacity-50"
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map((state) => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.address.pincode}
                        onChange={handleAddressChange}
                        required
                        disabled={isSubmitting}
                        pattern="[0-9]{6}"
                        title="Please enter a valid 6-digit pincode"
                        placeholder="Enter pincode"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* ============================== */}
            {/* TECHNOLOGY ACCESS SECTION */}
            {/* ============================== */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <Laptop size={24} />
                    Technology Access
                  </h2>
                </div>
                <div className="p-6 space-y-6">
                  {/* Device Available */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Device Available for Learning <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Laptop', 'Tablet', 'Mobile', 'Desktop'].map((device) => (
                        <label 
                          key={device} 
                          className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.technology.device === device 
                              ? 'border-orange-600 bg-orange-50 text-orange-700' 
                              : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                          } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <input
                            type="radio"
                            name="device"
                            value={device}
                            checked={formData.technology.device === device}
                            onChange={() => handleTechnologyChange('device', device)}
                            required
                            disabled={isSubmitting}
                            className="sr-only"
                          />
                          <Laptop size={20} className={formData.technology.device === device ? 'text-orange-600' : 'text-gray-400'} />
                          <span className="font-medium">{device}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Internet Availability */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Internet Availability <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: 'Stable', icon: '🟢', desc: 'High-speed, reliable' },
                        { value: 'Moderate', icon: '🟡', desc: 'Occasional drops' },
                        { value: 'Limited', icon: '🔴', desc: 'Basic connectivity' }
                      ].map((option) => (
                        <label 
                          key={option.value} 
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.technology.internetAvailability === option.value 
                              ? 'border-orange-600 bg-orange-50' 
                              : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                          } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <input
                            type="radio"
                            name="internetAvailability"
                            value={option.value}
                            checked={formData.technology.internetAvailability === option.value}
                            onChange={() => handleTechnologyChange('internetAvailability', option.value)}
                            required
                            disabled={isSubmitting}
                            className="sr-only"
                          />
                          <span className="text-2xl">{option.icon}</span>
                          <span className="font-medium text-gray-700">{option.value}</span>
                          <span className="text-xs text-gray-500 text-center">{option.desc}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* ============================== */}
            {/* DECLARATION & CONSENT SECTION */}
            {/* ============================== */}
            <FadeIn delay={0.4}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-rose-600 to-rose-700 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <CheckCircle size={24} />
                    Declaration & Consent
                  </h2>
                </div>
                <div className="p-6">
                  <label className="flex items-start gap-4 cursor-pointer">
                    <input
                      type="checkbox"
                      name="declaration"
                      checked={formData.declaration}
                      onChange={handleDeclarationChange}
                      required
                      disabled={isSubmitting}
                      className="w-5 h-5 mt-1 text-rose-600 focus:ring-rose-500 rounded"
                    />
                    <span className="text-sm text-gray-600 leading-relaxed">
                      I hereby declare that the information provided above is true and correct to the best of my knowledge. I understand that SkillSnap Learning reserves the right to modify schedules, faculty, and course structure if required. I agree to abide by the terms and policies of the institution.
                    </span>
                  </label>
                </div>
              </div>
            </FadeIn>

            {/* ============================== */}
            {/* ERROR/SUCCESS MESSAGE */}
            {/* ============================== */}
            {message.text && (
              <FadeIn>
                <div className={`p-4 rounded-xl text-center ${
                  message.type === 'success' 
                    ? 'bg-green-100 text-green-700 border border-green-200' 
                    : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  {message.text}
                </div>
              </FadeIn>
            )}

            {/* ============================== */}
            {/* SUBMIT BUTTON */}
            {/* ============================== */}
            <FadeIn delay={0.5}>
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.declaration}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-12 py-5 rounded-full font-bold text-xl shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={24} className="animate-spin" />
                      {getButtonText()}
                    </>
                  ) : (
                    <>
                      <Sparkles size={24} />
                      {getButtonText()}
                    </>
                  )}
                </button>
                <p className="text-sm text-gray-500 mt-4">
                  Secure payment powered by Razorpay
                </p>
              </div>
            </FadeIn>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-10 border-t border-gray-200 text-gray-600 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 text-center md:text-left">
            <p>&copy; 2026 Skillsnap Learning Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="hover:text-gray-900">Privacy Policy</Link>
              <Link href="/terms-of-use" className="hover:text-gray-900">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// =====================================
// Main Component
// =====================================

export default function AdmissionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-b from-blue-50 to-white" />}>
      <AdmissionForm />
    </Suspense>
  );
}