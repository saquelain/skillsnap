'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { 
  CheckCircle2, 
  Download, 
  Home, 
  Copy, 
  Check,
  GraduationCap,
  User,
  Phone,
  Mail,
  Lock,
  FileText,
  Calendar,
  AlertCircle,
  Loader2
} from 'lucide-react';

import { AdmissionStatusResponse } from '../types';

// =====================================
// Helper Components
// =====================================

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

// =====================================
// Main Component
// =====================================

function AdmissionSuccessContent() {
  const searchParams = useSearchParams();
  const admissionId = searchParams.get('id');

  const [admissionData, setAdmissionData] = useState<AdmissionStatusResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);


  // Fetch admission details
  useEffect(() => {
    const fetchAdmissionDetails = async () => {
      if (!admissionId) {
        setError('No admission ID provided');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/public/admission/${admissionId}`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch admission details');
        }

        if (data.success) {
          setAdmissionData(data.data);
        } else {
          throw new Error(data.message || 'Something went wrong');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load admission details');
      } finally {
        setLoading(false);
      }
    };

    fetchAdmissionDetails();
  }, [admissionId]);

  // Copy to clipboard function
  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Download invoice
  const downloadInvoice = async () => {
    if (!admissionId) return;
    
    setDownloading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/public/admission/${admissionId}/invoice`
      );
      
      if (!response.ok) {
        throw new Error('Failed to download invoice');
      }
      
      // Get the blob from response
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Invoice-${admissionData?.invoice?.number || admissionId}.pdf`;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Invoice download failed:', err);
      alert('Failed to download invoice. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading admission details...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !admissionData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={40} className="text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h1>
          <p className="text-gray-600 mb-8">{error || 'Unable to load admission details'}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admission"
              className="inline-flex items-center justify-center gap-2 bg-blue-950 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-900 transition-all"
            >
              Try Again
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all"
            >
              <Home size={18} />
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get password from phone (last 6 digits) - this is displayed from what we know
  // In real scenario, this comes from verify-payment response which we stored in URL or session
  const parentPhone = admissionData.payment?.paidAt ? '******' : '';

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white font-poppins">
      {/* Navbar */}
      <nav className="bg-white/60 backdrop-blur-md border-b border-gray-100">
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
          <Link 
            href="/"
            className="bg-blue-950 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition-all hover:scale-105 shadow-lg shadow-blue-200"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Success Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Success Icon & Message */}
        <FadeIn>
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={56} className="text-green-600" />
            </motion.div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
              Payment Successful! 🎉
            </h1>
            <p className="text-lg text-gray-600">
              Welcome to SkillSnap Learning Family
            </p>
          </div>
        </FadeIn>

        {/* Invoice Card */}
        <FadeIn delay={0.1}>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <FileText size={24} />
                Invoice Details
              </h2>
            </div>
            <div className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Invoice Number</p>
                  <p className="text-xl font-bold text-gray-800">{admissionData.invoice?.number || 'N/A'}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-sm text-gray-500 mb-1">Amount Paid</p>
                  <p className="text-3xl font-bold text-green-600">₹{admissionData.payment?.amount?.toLocaleString('en-IN') || '19,999'}</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Payment Date</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {admissionData.payment?.paidAt ? formatDate(admissionData.payment.paidAt) : 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FileText size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Admission ID</p>
                    <p className="text-sm font-semibold text-gray-800">{admissionData.admissionId}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Student Details Card */}
        <FadeIn delay={0.2}>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <GraduationCap size={24} />
                Student Details
              </h2>
            </div>
            <div className="p-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <User size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Student Name</p>
                    <p className="text-lg font-semibold text-gray-800">{admissionData.student?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <GraduationCap size={20} className="text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Class Enrolled</p>
                    <p className="text-lg font-semibold text-gray-800">Class {admissionData.student?.class}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Login Credentials Card */}
        <FadeIn delay={0.3}>
          <div className="bg-white rounded-2xl shadow-lg border border-amber-200 overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <Lock size={24} />
                Student Login Credentials
              </h2>
            </div>
            <div className="p-6">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-amber-800">
                  <strong>📝 Note:</strong> These credentials will be used when our online learning platform launches. Please save them securely.
                </p>
              </div>
              
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email / Username</p>
                      <p className="text-sm font-semibold text-gray-800">Parent&apos;s registered email</p>
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Lock size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Password</p>
                      <p className="text-sm font-semibold text-gray-800">Last 6 digits of parent&apos;s phone number</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Next Steps Card */}
        <FadeIn delay={0.4}>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <CheckCircle2 size={24} />
                What&apos;s Next?
              </h2>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-teal-600 text-sm font-bold">1</span>
                  </div>
                  <p className="text-gray-700">Our team will contact you within <strong>24 hours</strong> to confirm your enrollment.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-teal-600 text-sm font-bold">2</span>
                  </div>
                  <p className="text-gray-700">You will receive a <strong>welcome email</strong> with complete onboarding details.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-teal-600 text-sm font-bold">3</span>
                  </div>
                  <p className="text-gray-700">Save your <strong>Admission ID</strong> and <strong>Invoice Number</strong> for future reference.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-teal-600 text-sm font-bold">4</span>
                  </div>
                  <p className="text-gray-700">For any queries, contact us at <a href="mailto:support@skillsnaplearning.com" className="text-teal-600 font-semibold hover:underline">support@skillsnaplearning.com</a></p>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Action Buttons */}
        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-105 transition-all"
            >
              <Home size={20} />
              Back to Home
            </Link>
            <button
              onClick={downloadInvoice}
              disabled={downloading}
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download size={20} />
                  Download Invoice
                </>
              )}
            </button>
          </div>
        </FadeIn>

        {/* Support Info */}
        <FadeIn delay={0.6}>
          <div className="text-center mt-10 pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              Need help? Contact us at{' '}
              <a href="tel:+919311933961" className="text-blue-600 font-semibold hover:underline">
                +91 9311933961
              </a>
              {' '}or{' '}
              <a href="mailto:support@skillsnaplearning.com" className="text-blue-600 font-semibold hover:underline">
                support@skillsnaplearning.com
              </a>
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

export default function AdmissionSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <AdmissionSuccessContent />
    </Suspense>
  );
}