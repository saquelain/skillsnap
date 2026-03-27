'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Phone, Mail, MessageCircle, MapPin, ChevronDown, ChevronUp, Facebook, Instagram, Linkedin, Youtube, Users, BookOpen, Shield } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';

// — same FadeIn pattern used across your project —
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

const CONTACT_FAQS = [
  {
    q: 'How quickly will I get a response after reaching out?',
    a: 'Our team typically responds within 24 hours on working days. For urgent queries, we recommend calling or messaging us on WhatsApp for a faster response.'
  },
  {
    q: 'Can I talk to a counsellor before enrolling my child?',
    a: 'Absolutely! You can call us or fill out the enquiry form on our homepage and our academic counsellors will reach out to understand your child\'s needs and guide you through the right plan.'
  },
  {
    q: 'What is the best way to contact SkillSnap for technical issues?',
    a: 'For technical issues with the app or platform, please email us at info@skillsnaplearning.com with a description of the problem and your registered phone number. We resolve most issues within 24-48 hours.'
  },
  {
    q: 'Is there a WhatsApp number I can message on?',
    a: 'Yes! You can reach us on WhatsApp at +91 9217374255. We are available Monday to Saturday, 9 AM to 7 PM.'
  },
  {
    q: 'Where is SkillSnap Learning registered?',
    a: 'SkillSnap Learning Pvt. Ltd. is registered at 216, Kakru, Ambala – 134003, Haryana, India. Our operations team is based in Gurgaon, Haryana.'
  },
];

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const contactCards = [
    {
      icon: Phone,
      label: 'Call Us',
      value: '+91 9217374255',
      subtext: 'Mon – Sat, 9 AM to 7 PM',
      href: 'tel:+919217374255',
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      hoverBorder: 'hover:border-blue-300',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+91 9311933962',
      subtext: 'Message us anytime',
      href: 'https://wa.me/919311933962',
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      hoverBorder: 'hover:border-green-300',
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: 'info@skillsnaplearning.com',
      subtext: 'We reply within 24 hours',
      href: 'mailto:info@skillsnaplearning.com',
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      hoverBorder: 'hover:border-orange-300',
    },
  ];

  const socialLinks = [
    { Icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61586000617763', label: 'Facebook', hoverColor: 'hover:bg-blue-600' },
    { Icon: Instagram, href: 'https://www.instagram.com/skillsnaplearning', label: 'Instagram', hoverColor: 'hover:bg-pink-600' },
    { Icon: XIcon, href: 'https://x.com/skillsnaplearn', label: 'X', hoverColor: 'hover:bg-black' },
    { Icon: Linkedin, href: 'https://www.linkedin.com/company/skillsnap-learning-pvt-ltd/posts/?feedView=all', label: 'LinkedIn', hoverColor: 'hover:bg-blue-700' },
    { Icon: Youtube, href: 'https://www.youtube.com/@skillsnaplearn', label: 'YouTube', hoverColor: 'hover:bg-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">

      <Navbar activePage="home" />

      {/* ── Hero ── */}
      <header className="bg-white border-b border-gray-200 pt-32">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
              <Mail size={13} fill="currentColor" />
              We're here to help
            </div>
            <h1 className="text-4xl font-bold text-blue-950 mb-3">Contact Us</h1>
            <p className="text-gray-600 max-w-xl leading-relaxed">
              Have a question about our courses, plans, or your child's learning journey? 
              Our team is ready to help — reach out through any of the channels below.
            </p>
          </FadeIn>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-12">

        {/* ── Contact Cards ── */}
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactCards.map((card, idx) => (
              <a
                key={idx}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`${card.bg} border border-transparent ${card.hoverBorder} rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group`}
              >
                <div className={`w-11 h-11 ${card.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <card.icon size={22} className={card.iconColor} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">{card.label}</p>
                  <p className="text-sm font-bold text-gray-800 break-all">{card.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{card.subtext}</p>
                </div>
              </a>
            ))}
          </div>
        </FadeIn>

        {/* ── Address + Map ── */}
        <FadeIn delay={0.1}>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="grid md:grid-cols-2">

              {/* Left — address info */}
              <div className="p-8 flex flex-col gap-8">
                <div>
                  <h2 className="text-xl font-bold text-blue-950 mb-4">Our Addresses</h2>

                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-orange-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={18} className="text-orange-600" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Operations</p>
                        <p className="text-sm font-semibold text-gray-800">218-219, Tower-A, Spaze Edge, Sector 47</p>
                        <p className="text-sm text-gray-500">Gurugram, Haryana – 122018</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Registered Address</p>
                        <p className="text-sm font-semibold text-gray-800">216, Kakru, Ambala – 134003</p>
                        <p className="text-sm text-gray-500">Haryana, India</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Follow Us</p>
                  <div className="flex items-center gap-2">
                    {socialLinks.map((social, idx) => {
                      const IconComponent = social.Icon;
                      return (
                        <a
                          key={idx}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className={`w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-white ${social.hoverColor} transition-all duration-300 hover:scale-110`}
                        >
                          <IconComponent size={16} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right — Google Map */}
              <div className="h-64 md:h-auto min-h-[280px] bg-gray-100 relative">
                {/* 👇 Replace the src below with your actual Google Maps embed URL */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7019.157143848023!2d77.0457048935791!3d28.401793999999985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d233333064be5%3A0xb722b799f89e3e22!2sSkillsnap%20Learning%20Private%20Limited!5e0!3m2!1sen!2sin!4v1771392628611!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '280px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SkillSnap Learning location"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

            </div>
          </div>
        </FadeIn>

        {/* ── FAQ ── */}
        <FadeIn delay={0.2}>
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-blue-950 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {CONTACT_FAQS.map((faq, i) => (
                <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-orange-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-800 text-sm pr-4">{faq.q}</span>
                    {openFaq === i ? (
                      <ChevronUp size={18} className="text-orange-500 shrink-0" />
                    ) : (
                      <ChevronDown size={18} className="text-gray-400 shrink-0" />
                    )}
                  </button>
                  {openFaq === i && (
                    <div className="p-4 bg-white text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </main>

      {/* ── Footer ── */}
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
                We create unique learning paths for every student, ensuring the curriculum matches their abilities and inspires growth.
              </p>
              <div className="flex items-center justify-center md:justify-start gap-3">
                {socialLinks.map((social, idx) => {
                  const IconComponent = social.Icon;
                  return (
                    <a
                      key={idx}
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
                  <a href="#" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Users size={16} className="text-orange-500" />
                    <span>About Us</span>
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Phone size={16} className="text-orange-500" />
                    <span>Contact Us</span>
                  </Link>
                </li>
                <li>
                  <Link href="/students" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <BookOpen size={16} className="text-orange-500" />
                    <span>Student&apos;s Corner</span>
                  </Link>
                </li>
                <li>
                  <Link href="/parents" className="flex items-center justify-center md:justify-start gap-2 hover:text-orange-400 transition-colors">
                    <Shield size={16} className="text-orange-500" />
                    <span>Parent&apos;s Corner</span>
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