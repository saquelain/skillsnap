"use client";

import { useState } from "react";
import Link from "next/link";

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

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "SkillSnap Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Child safety", href: "/child-safety" },
  { label: "Why SkillSnap", href: "/whyskillsnap" },
  { label: "Careers", href: "/careers" },
  { label: "Our Culture", href: "/ourculture" },
];

const subjectLinks = [
  { label: "English", href: "/english" },
  { label: "Math", href: "/math" },
  { label: "Science", href: "/science" },
  { label: "Social Science", href: "/social-science" },
  { label: "Coding", href: "/codingcourse" },
];
const productLinks = [
  { label: "FAQ's", href: "/faqs" },
  { label: "Student's Corner", href: "/students" },
  { label: "Parent's Corner", href: "/parents" },
];

/* ─── Reusable sub-components ─────────────────────────────────────────────── */

function BrandBlock({ layout }: { layout: "grid" | "flex" }) {
  return (
    <div className="flex flex-col gap-6">
      {/* FIX 1: removed object-left to prevent logo from shifting */}
      <img
        src="/assets/logo.png"
        alt="SkillSnap Logo"
        className="h-16 object-contain self-start"
      />
      <p
        className="text-base font-semibold"
        style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
      >
        Let&apos;s Build Community :
      </p>
      {/* FIX 2: tighter gap + smaller icon size so 4-col grid looks compact */}
      {layout === "grid" ? (
        <div className="grid grid-cols-4 gap-2">
          {socialIcons.map((icon) => (
            <a
              key={icon.alt}
              href={icon.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={icon.alt}
            >
              <img
                src={icon.src}
                alt={icon.alt}
                className="w-9 h-9 object-contain"
              />
            </a>
          ))}
        </div>
      ) : (
        <div className="flex flex-row flex-wrap gap-3">
          {socialIcons.map((icon) => (
            <a
              key={icon.alt}
              href={icon.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={icon.alt}
            >
              <img
                src={icon.src}
                alt={icon.alt}
                className="w-9 h-9 object-contain"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function CompanyBlock() {
  return (
    <div className="flex flex-col gap-6">
      <h3
        className="text-lg font-bold"
        style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
      >
        Company
      </h3>
      <ul className="flex flex-col gap-5">
        {companyLinks.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-base font-medium transition hover:opacity-70"
              style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SubjectsBlock() {
  return (
    <div className="flex flex-col gap-6">
      <h3
        className="text-lg font-bold"
        style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
      >
        Subjects
      </h3>
      <ul className="flex flex-col gap-5">
        {subjectLinks.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-base font-medium transition hover:opacity-70"
              style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductBlock() {
  return (
    <div className="flex flex-col gap-6">
      <h3
        className="text-lg font-bold"
        style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
      >
        Product
      </h3>

      <ul className="flex flex-col gap-5">
        {productLinks.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-base font-medium transition hover:opacity-70"
              style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
function SubscribeBlock({
  email,
  setEmail,
}: {
  email: string;
  setEmail: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <h3
          className="text-lg font-bold"
          style={{ color: "#042F87", fontFamily: "'Poppins', sans-serif" }}
        >
          Join Our Newsfeed &amp; Blogs
        </h3>
        <div
          className="flex items-center justify-between rounded-2xl px-4 py-1.5"
          style={{ outline: "1px solid #FE6006" }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="flex-1 bg-transparent outline-none text-base min-w-0"
            style={{
              color: "#262626",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          />
          <button
            className="ml-2 px-5 py-3 rounded-xl text-base font-medium shrink-0 transition hover:opacity-90"
            style={{
              backgroundColor: "#FE6006",
              color: "#3A0CA3",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Send
          </button>
        </div>
      </div>
      <div className="flex gap-3">
        <a href="#" aria-label="Download on App Store">
          <img
            src="/assets/appstore.svg"
            alt="App Store"
            className="h-[54px] object-contain"
          />
        </a>
        <a href="#" aria-label="Get it on Google Play">
          <img
            src="/assets/playstore.svg"
            alt="Google Play"
            className="h-[54px] object-contain"
          />
        </a>
      </div>
    </div>
  );
}

/* ─── Main Footer ──────────────────────────────────────────────────────────── */

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <>
      <footer
        className="relative w-full overflow-hidden"
        style={{ backgroundColor: "#E0DEDE" }}
      >
        {/* Centered background image */}
        <img
          src="/assets/footer-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
        />

        {/* Content sits above bg image */}
        <div className="relative z-10">
          {/* ── DESKTOP (xl+): 5-column row, icons in 4-col grid (2 rows) ── */}
          <div className="hidden xl:flex flex-row gap-10 items-start px-[180px] py-[72px]">
            <div className="flex-1">
              <BrandBlock layout="grid" />
            </div>
            <div className="flex-1">
              <CompanyBlock />
            </div>
            <div className="flex-1">
              <SubjectsBlock />
            </div>
            <div className="flex-1">
              <ProductBlock />
            </div>
            <div className="flex-1">
              <SubscribeBlock email={email} setEmail={setEmail} />
            </div>
          </div>

          {/* ── TABLET (md to xl): flex-col, Brand full with flex-row icons ── */}
          <div className="hidden md:flex xl:hidden flex-col gap-8 px-4 py-10">
            {/* FIX 3: tablet uses flex layout for icons (single row) */}
            <BrandBlock layout="flex" />
            <div className="grid grid-cols-2 gap-6">
              <CompanyBlock />
              <SubjectsBlock />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <ProductBlock />
              <SubscribeBlock email={email} setEmail={setEmail} />
            </div>
          </div>

          {/* ── MOBILE (< md): flex-col, Brand with 4-col grid icons (2 rows) ── */}
          <div className="flex md:hidden flex-col gap-8 px-4 py-10">
            {/* FIX 4: mobile uses grid layout for icons (2×4) */}
            <BrandBlock layout="grid" />
            <div className="grid grid-cols-2 gap-6">
              <CompanyBlock />
              <SubjectsBlock />
            </div>
            <ProductBlock />
            <SubscribeBlock email={email} setEmail={setEmail} />
          </div>
        </div>
        {/* end relative z-10 */}
      </footer>

      {/* Copyright Bar */}
      <div className="w-full bg-[#FA7D37] flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 xl:px-[180px] py-8">
        <div className="flex items-center gap-2">
          <img
            src="/assets/copyright.svg"
            alt="Copyright"
            className="w-[21px] h-[21px] flex-shrink-0"
          />
          <span className="text-[#262626] text-base font-normal leading-6">
            2026 Skillsnap Learning Pvt. Ltd. All rights reserved.
          </span>
        </div>
        <span className="text-[#262626] text-base font-normal leading-6 sm:text-right">
          Privacy Policy &nbsp;|&nbsp; Terms of Use
        </span>
      </div>
      <span className="text-[#262626] text-base font-normal leading-6 sm:text-right">
        <Link href="/privacy-policy" className="hover:underline">
          Privacy Policy
        </Link>
        &nbsp;|&nbsp;
        <Link href="/terms-of-use" className="hover:underline">
          Terms of Use
        </Link>
      </span>
    </>
  );
}
