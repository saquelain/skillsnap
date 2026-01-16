'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowLeft,
  User,
  Calendar,
  School,
  BookOpen,
  Users,
  Phone,
  Mail,
  MapPin,
  Laptop,
  Wifi,
  CheckCircle,
  Sparkles,
  GraduationCap,
  Shield,
  Clock,
  Award
} from 'lucide-react';

// Reusable FadeIn component
const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

// Indian States list
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

export default function AdmissionPage() {
  const [formData, setFormData] = useState({
    // Student Details
    studentName: '',
    dateOfBirth: '',
    gender: '',
    studentClass: '',
    schoolName: '',
    board: '',
    
    // Parent/Guardian Details
    parentName: '',
    relationship: '',
    mobileNumber: '',
    email: '',
    whatsappSame: true,
    whatsappNumber: '',
    
    // Communication Details
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Technology Access
    device: '',
    internetAvailability: '',
    
    // Declaration
    declaration: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      // Here you would integrate with your payment gateway and backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/admission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      // Redirect to payment page or show success
      setSubmitMessage({ 
        type: 'success', 
        text: 'Form submitted successfully! Redirecting to payment...' 
      });
      
      // TODO: Integrate payment gateway redirect here
      // window.location.href = data.paymentUrl;
      
    } catch (error: any) {
      setSubmitMessage({ 
        type: 'error', 
        text: error.message || 'Failed to submit. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white font-poppins text-gray-800">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image 
              src="/skillsnaplogotransparent.png" 
              alt="SkillSnap Logo" 
              width={300}
              height={150}
              className="h-[150px] w-auto object-contain mt-4"
              priority
            />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-blue-900">
            <Link href="/students" className="hover:text-orange-600 transition-colors">Student's Corner</Link>
            <Link href="/parents" className="hover:text-orange-600 transition-colors">Parent's Corner</Link>
            <Link href="/#contact-form" className="hover:text-orange-600 transition-colors">Contact Us</Link>
          </div>
          <Link 
            href="/#contact-form"
            className="bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition-all hover:scale-105 shadow-lg shadow-blue-200"
          >
            Talk to an Expert
          </Link>
        </div>
      </nav>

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
            <p className="text-xl text-gray-600 mb-6">
              Empowering Students from Class 6 to 10
            </p>
          </FadeIn>

          {/* Pricing Banner */}
          <FadeIn delay={0.4}>
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-950 to-blue-800 text-white px-8 py-4 rounded-2xl shadow-xl">
              <div className="text-left">
                <p className="text-blue-200 text-sm line-through">₹39,999/-</p>
                <p className="text-3xl font-bold">₹19,999/-</p>
              </div>
              <div className="h-12 w-px bg-blue-700"></div>
              <div className="text-left">
                <p className="text-orange-300 font-bold text-sm">LIMITED TIME OFFER</p>
                <p className="text-blue-200 text-xs">50% OFF on Early Enrollment</p>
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
              <span>Instant Access After Payment</span>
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
            
            {/* Student Details */}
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
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter student's full name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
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
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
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
                              checked={formData.gender === option}
                              onChange={handleInputChange}
                              required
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
                    <div className="grid grid-cols-5 gap-3">
                      {['6', '7', '8', '9', '10'].map((cls) => (
                        <label 
                          key={cls} 
                          className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.studentClass === cls 
                              ? 'border-blue-600 bg-blue-50 text-blue-700' 
                              : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="studentClass"
                            value={cls}
                            checked={formData.studentClass === cls}
                            onChange={handleInputChange}
                            required
                            className="sr-only"
                          />
                          <span className="font-bold">Class {cls}</span>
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
                        value={formData.schoolName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter school name"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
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
                              checked={formData.board === option}
                              onChange={handleInputChange}
                              required
                              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Parent/Guardian Details */}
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
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter parent/guardian name"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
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
                              checked={formData.relationship === option}
                              onChange={handleInputChange}
                              required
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
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                        required
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit mobile number"
                        placeholder="Enter 10-digit mobile number"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter email address"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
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
                            checked={formData.whatsappSame === true}
                            onChange={() => setFormData(prev => ({ ...prev, whatsappSame: true, whatsappNumber: '' }))}
                            className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm text-gray-700">Same as Mobile</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="whatsappSame"
                            checked={formData.whatsappSame === false}
                            onChange={() => setFormData(prev => ({ ...prev, whatsappSame: false }))}
                            className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm text-gray-700">Different</span>
                        </label>
                      </div>
                      {!formData.whatsappSame && (
                        <input
                          type="tel"
                          name="whatsappNumber"
                          value={formData.whatsappNumber}
                          onChange={handleInputChange}
                          required
                          pattern="[0-9]{10}"
                          title="Please enter a valid 10-digit mobile number"
                          placeholder="Enter WhatsApp number"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Communication Details */}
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
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      placeholder="Enter complete residential address"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none"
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
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter city"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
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
                        value={formData.pincode}
                        onChange={handleInputChange}
                        required
                        pattern="[0-9]{6}"
                        title="Please enter a valid 6-digit pincode"
                        placeholder="Enter pincode"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Technology Access */}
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
                            formData.device === device 
                              ? 'border-orange-600 bg-orange-50 text-orange-700' 
                              : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="device"
                            value={device}
                            checked={formData.device === device}
                            onChange={handleInputChange}
                            required
                            className="sr-only"
                          />
                          <Laptop size={20} className={formData.device === device ? 'text-orange-600' : 'text-gray-400'} />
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
                            formData.internetAvailability === option.value 
                              ? 'border-orange-600 bg-orange-50' 
                              : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="internetAvailability"
                            value={option.value}
                            checked={formData.internetAvailability === option.value}
                            onChange={handleInputChange}
                            required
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

            {/* Declaration & Consent */}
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
                      onChange={handleInputChange}
                      required
                      className="w-5 h-5 mt-1 text-rose-600 focus:ring-rose-500 rounded"
                    />
                    <span className="text-sm text-gray-600 leading-relaxed">
                      I hereby declare that the information provided above is true and correct to the best of my knowledge. I understand that SkillSnap Learning reserves the right to modify schedules, faculty, and course structure if required. I agree to abide by the terms and policies of the institution.
                    </span>
                  </label>
                </div>
              </div>
            </FadeIn>

            {/* Submit Message */}
            {submitMessage.text && (
              <FadeIn>
                <div className={`p-4 rounded-xl text-center ${
                  submitMessage.type === 'success' 
                    ? 'bg-green-100 text-green-700 border border-green-200' 
                    : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  {submitMessage.text}
                </div>
              </FadeIn>
            )}

            {/* Submit Button */}
            <FadeIn delay={0.5}>
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.declaration}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-12 py-5 rounded-full font-bold text-xl shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={24} />
                      Submit & Pay ₹19,999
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