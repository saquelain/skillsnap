"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Clock,
  Users,
  Calendar,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Send,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Image from "next/image";
import PageHeader from "@/components/shared/PageHeader";
import contactimage from "@/public/assets/jobs/contact-image.jpg";

// Dynamic Data Store
const jobsData = {
  "visual-designer": {
    title: "Visual Designer",
    vacancies: "01",
    location: "In-office / Gurugram",
    type: "Full Time",
    experience: "2-4 years",
    salary: "₹5,00,000 - ₹8,00,000 PA",
    whoLook: [
      "Creative thinker who can translate brand strategies into compelling visual identities.",
      "Proficient in Adobe Creative Suite (Photoshop, Illustrator, After Effects).",
      "Strong understanding of visual hierarchy, color theory, and typography.",
      "Experience in creating marketing materials for digital and print media.",
      "Ability to handle multiple projects and work within tight deadlines.",
    ],
    whatDo: [
      "Translating brand strategies into compelling visual identities.",
      "Developing high-quality marketing collateral and digital assets.",
      "Collaborating with the marketing team for campaign visuals.",
      "Ensuring brand consistency across all company platforms.",
      "Creating motion graphics and video content for social media.",
    ],
  },
  "ui-ux-designer": {
    title: "UI/UX Designer",
    vacancies: "02",
    location: "In-Office / Gurugram",
    type: "Full Time",
    experience: "1-3 years",
    salary: "₹3,00,000 - ₹6,00,000 PA",
    whoLook: [
      "A designer who thinks beyond visuals and focuses on solving real user problems.",
      "Strong understanding of UI/UX principles, usability, and user behavior.",
      "Someone who can turn complex ideas into simple, intuitive interfaces.",
      "Detail-oriented with a strong eye for typography, spacing, and layout.",
    ],
    whatDo: [
      "Designing user-friendly interfaces for web and mobile platforms.",
      "Creating wireframes, user flows, and high-fidelity UI designs.",
      "Conducting basic user research and usability testing.",
      "Building interactive prototypes to communicate design ideas.",
    ],
  },
  "frontend-developer": {
    title: "Frontend Developer",
    vacancies: "02",
    location: "In-office / Gurugram",
    type: "Full Time",
    experience: "1-3 years",
    salary: "₹4,00,000 - ₹7,00,000 PA",
    whoLook: [
      "Expertise in React.js, Next.js, and Tailwind CSS.",
      "Strong understanding of responsive design and cross-browser compatibility.",
      "Familiarity with RESTful APIs and state management tools.",
      "Passion for clean code and performance optimization.",
    ],
    whatDo: [
      "Building responsive, performance interfaces for our learning platform.",
      "Collaborating with designers to bring UI/UX designs to life.",
      "Optimizing applications for maximum speed and scalability.",
      "Participating in code reviews and maintaining high-quality codebases.",
    ],
  },
};

export default function JobDetailsPage() {
  const params = useParams();
  const jobId = Array.isArray(params.slug) ? params.slug[0] : params.slug as string;
  const job = jobsData[jobId as keyof typeof jobsData] || jobsData["ui-ux-designer"];

  const socialIcons = [
    {
      src: "/assets/fi_15047435.png",
      alt: "Facebook",
      link: "https://www.facebook.com/profile.php?id=61586000617763",
    },
    {
      src: "/assets/fi_3955024.png",
      alt: "Instagram",
      link: "https://www.instagram.com/skillsnaplearning",
    },
    {
      src: "/assets/fi_5969020.png",
      alt: "X",
      link: "https://x.com/skillsnaplearn",
    },
    {
      src: "/assets/fi_3670147.png",
      alt: "YouTube",
      link: "https://www.youtube.com/@skillsnaplearn",
    },
    {
      src: "/assets/fi_145808.png",
      alt: "Pinterest",
      link: "https://www.pinterest.com/skillsnaplearning",
    },
    {
      src: "/assets/fi_145807.png",
      alt: "LinkedIn",
      link: "https://www.linkedin.com/company/skillsnap-learning-pvt-ltd/posts/?feedView=all",
    },
    {
      src: "/assets/fi_3670051.png",
      alt: "WhatsApp",
      link: "https://wa.me/919876543210",
    },
    {
      src: "/assets/fi_5968804.png",
      alt: "Telegram",
      link: "https://t.me/skillsnaplearn",
    },
  ];

  return (
    <div className="bg-[#fdfdfd] min-h-screen font-sans">
      <Navbar />

      <PageHeader
        title={job.title}
        subtitle={`Job Type: ${job.type}   No of Vacancies: ${job.vacancies}`}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* LEFT COLUMN: Main Content */}
          <div className="lg:w-2/3">
            <div className="rounded-xl overflow-hidden mb-10 shadow-sm">
              <Image
                src={contactimage}
                alt={job.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            <div className="space-y-10 text-[#444] leading-relaxed">
              {/* Who Are We Looking For */}
              <section>
                <h2 className="text-2xl font-bold text-black mb-4">
                  Who Are We Looking For
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  {job.whoLook.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* What You Will Be Doing */}
              <section>
                <h2 className="text-2xl font-bold text-black mb-4">
                  What You Will Be Doing
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  {job.whatDo.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* Salary Section */}
              <section>
                <h2 className="text-2xl font-bold text-black mb-4">Salary</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>{job.salary}</li>
                  <li>Salary Review: Quarterly</li>
                </ul>
              </section>

              {/* Working Hours/Days */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold text-black mb-4">
                    Working Hours
                  </h2>
                  <p className="text-gray-600">11 AM – 5 PM</p>
                </section>
                <section>
                  <h2 className="text-2xl font-bold text-black mb-4">
                    Working Days
                  </h2>
                  <p className="text-gray-600">
                    <span className="font-semibold">Weekly:</span> 5 days.
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Weekend:</span> Friday,
                    Saturday
                  </p>
                </section>
              </div>

              {/* Statement */}
              <section className="pt-8 border-t border-gray-100">
                <h2 className="text-xl font-bold text-black mb-2">
                  Our Statement
                </h2>
                <p className="italic text-gray-500">
                  We believe great design is not just how it looks—but how it
                  works. We're building products that make a difference, and
                  we're looking for teammates who want to grow with us.
                </p>
              </section>
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar Summary */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-50">
                <h3 className="text-2xl font-bold mb-6">Job Summary</h3>

                <div className="space-y-6">
                  <SummaryItem
                    icon={<MapPin size={20} />}
                    label="Location"
                    value={job.location}
                  />
                  <SummaryItem
                    icon={<Briefcase size={20} />}
                    label="Job Type"
                    value={job.type}
                  />
                  <SummaryItem
                    icon={<Clock size={20} />}
                    label="Date posted"
                    value="posted 1 month ago"
                  />
                  <SummaryItem
                    icon={<Calendar size={20} />}
                    label="Experience"
                    value={job.experience}
                  />
                  <SummaryItem
                    icon={<Users size={20} />}
                    label="Vacancy"
                    value={job.vacancies}
                  />
                </div>

                <button className="w-full mt-10 bg-[#222] hover:bg-black text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                  Apply Now <ArrowRight size={18} />
                </button>
              </div>

              {/* Social Icons */}
              <div className="space-y-3">
                <p className="text-sm font-bold text-gray-700">Share this:</p>
                <div className="grid grid-cols-4 gap-3">
                  {socialIcons.map((icon) => (
                    <a
                      key={icon.alt}
                      href={icon.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-50 hover:bg-gray-100 rounded-lg p-2 flex items-center justify-center transition"
                    >
                      <img src={icon.src} alt={icon.alt} loading="lazy" decoding="async" className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Helper Components
function SummaryItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 text-gray-400">{icon}</div>
      <div>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function SocialIcon({ color, icon }: { color: string; icon: React.ReactNode }) {
  return (
    <div
      className={`${color} w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:opacity-85 transition-opacity`}
    >
      {icon}
    </div>
  );
}
