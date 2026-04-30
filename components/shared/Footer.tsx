"use client";

import Link from "next/link";

// ── Social Icons (inline SVG — no image files needed) ────────────────────────

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61586000617763",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/skillsnaplearning",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/skillsnaplearn",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@skillsnaplearn",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/skillsnaplearning",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/skillsnap-learning-pvt-ltd/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919876543210",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.138.564 4.14 1.534 5.874L.057 23.215a.75.75 0 00.916.964l5.521-1.446A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.73 9.73 0 01-5.003-1.381l-.36-.214-3.716.974.99-3.608-.235-.372A9.718 9.718 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/skillsnaplearn",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

// ── Link columns ──────────────────────────────────────────────────────────────

const companyLinks = [
  { label: "About Us",      href: "/about"       },
  { label: "Contact Us",    href: "/contact"     },
  { label: "SkillSnap Blog",href: "/blog"        },
  { label: "Child Safety",  href: "/child-safety"},
  { label: "Why SkillSnap", href: "/whyskillsnap"},
  { label: "Careers",       href: "/careers"     },
  { label: "Our Culture",   href: "/our-culture"  },
];

const subjectLinks = [
  { label: "English",        href: "/english"        },
  { label: "Maths",          href: "/maths"          },
  { label: "Physics",          href: "/physics"          },
  { label: "Chemistry",          href: "/chemistry"          },
  { label: "Biology",          href: "/biology"          },
  // { label: "Science",        href: "/science"        },
  // { label: "Social Science", href: "/social-science" },
  { label: "Coding",         href: "/coding-course"   },
];

const resourceLinks = [
  { label: "NCERT Solutions", href: "/ncert-solutions" },
  { label: "Sample Papers",   href: "/sample-papers"  },
  { label: "MCQs",            href: "/mcqs"           },
  { label: "Worksheets",      href: "/worksheet"      },
  { label: "FAQ's",           href: "/faqs"           },
  // { label: "Student Corner",  href: "/students"       },
  // { label: "Parent Corner",   href: "/parents"        },
];

// ── Reusable link column ──────────────────────────────────────────────────────

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3
        className="text-[13px] font-bold uppercase tracking-[0.8px]"
        style={{ color: "#94A3B8" }}
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13.5px] font-medium transition-colors duration-150 hover:text-white"
              style={{ color: "#CBD5E1", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Main Footer ───────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <>
      <footer
        className="w-full py-14 sm:py-16 px-4 sm:px-6 lg:px-10"
        style={{ background: "#0B1F4B" }}
      >
        <div className="max-w-6xl mx-auto">

          {/* Top: Logo + tagline + socials */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-10 mb-10"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
          >
            {/* Brand */}
            <div className="flex flex-col gap-5 max-w-xs">
              <Link href="/" style={{ textDecoration: "none" }}>
                {/* Replace with your actual logo — use a white/light version */}
                <img
                  src="/assets/logo.png"
                  alt="SkillSnap Learning"
                  className="h-10 w-auto object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </Link>

              <p className="text-[13.5px] leading-relaxed" style={{ color: "#94A3B8" }}>
                Structured CBSE learning for classes 6–10. Smart quizzes, live doubt support, and premium notes — all in one place.
              </p>

              {/* App store badges */}
              <div className="flex gap-3 flex-wrap">
                <a href="#" aria-label="Download on App Store">
                  <img src="/assets/appstore.svg" alt="App Store" className="h-9 w-auto object-contain" />
                </a>
                <a href="#" aria-label="Get it on Google Play">
                  <img src="/assets/playstore.svg" alt="Google Play" className="h-9 w-auto object-contain" />
                </a>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex flex-col gap-4">
              <h3
                className="text-[13px] font-bold uppercase tracking-[0.8px]"
                style={{ color: "#94A3B8" }}
              >
                Follow Us
              </h3>
              <div className="grid grid-cols-4 gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      color: "#CBD5E1",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.14)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#CBD5E1";
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            <FooterCol title="Company"   links={companyLinks}  />
            <FooterCol title="Subjects"  links={subjectLinks}  />
            <FooterCol title="Resources" links={resourceLinks} />
          </div>

        </div>
      </footer>

      {/* Copyright bar */}
      <div
        className="w-full px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2"
        style={{ background: "#071535", borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <p className="text-[12.5px]" style={{ color: "#64748B" }}>
          © 2026 SkillSnap Learning Pvt. Ltd. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/privacy-policy"
            className="text-[12.5px] transition-colors hover:text-white"
            style={{ color: "#64748B", textDecoration: "none" }}
          >
            Privacy Policy
          </Link>
          <span style={{ color: "#334155" }}>|</span>
          <Link
            href="/terms-of-use"
            className="text-[12.5px] transition-colors hover:text-white"
            style={{ color: "#64748B", textDecoration: "none" }}
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </>
  );
}