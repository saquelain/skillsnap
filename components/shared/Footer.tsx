"use client";
import Link from "next/link";
import {
  BookOpen, FlaskConical, Globe, Calculator, FileText,
  ClipboardList, ScrollText, BookMarked, MessageSquare,
  AlignLeft, PenTool, Mic, Atom, TestTube2, Leaf,
  Sparkles, Phone, Mail, MapPin, ChevronRight,
} from "lucide-react";

// ── Data ────────────────────────────────────────────────────────────────────

const classes = ["6", "7", "8", "9", "10"];

const footerSections = [
  {
    heading: "CBSE Board",
    href: "/cbse-board",
    color: "#3B6FE8",
    bg: "#EEF3FF",
    icon: BookOpen,
    links: classes.map((c) => ({
      label: `CBSE Board Class ${c}`,
      href: `/cbse-board/class-${c}`,
    })),
  },
  {
    heading: "NCERT Solutions",
    href: "/ncert-solutions",
    color: "#0E9F6E",
    bg: "#ECFDF5",
    icon: BookMarked,
    links: classes.map((c) => ({
      label: `NCERT Solutions Class ${c}`,
      href: `/ncert-solutions/class-${c}`,
    })),
  },
  {
    heading: "Academics",
    color: "#7C3AED",
    bg: "#F5F3FF",
    icon: Atom,
    links: [
      { label: "Physics",   href: "/academics/physics",   icon: Atom      },
      { label: "Chemistry", href: "/academics/chemistry", icon: TestTube2 },
      { label: "Biology",   href: "/academics/biology",   icon: Leaf      },
      { label: "Maths",     href: "/academics/maths",     icon: Calculator },
    ],
  },
  {
    heading: "MCQs",
    href: "/mcqs",
    color: "#D97706",
    bg: "#FFFBEB",
    icon: ClipboardList,
    links: [
      ...classes.map((c) => ({ label: `MCQs Class ${c}`, href: `/mcqs/class-${c}` })),
    ],
  },
  {
    heading: "Worksheets",
    href: "/worksheet",
    color: "#E11D48",
    bg: "#FFF1F2",
    icon: ScrollText,
    links: classes.map((c) => ({
      label: `Worksheet Class ${c}`,
      href: `/worksheet/class-${c}`,
    })),
  },
  {
    heading: "English",
    href: "/english",
    color: "#0284C7",
    bg: "#F0F9FF",
    icon: BookOpen,
    links: [
      { label: "Essay",      href: "/english/essay",      icon: AlignLeft    },
      { label: "Speech",     href: "/english/speech",     icon: Mic          },
      { label: "Grammar",    href: "/english/grammar",    icon: PenTool      },
      { label: "Vocabulary", href: "/english/vocabulary", icon: FileText     },
      { label: "Quotes",     href: "/english/quotes",     icon: MessageSquare },
    ],
  },
  {
    heading: "Fun & Facts",
    href: "/fun-facts",
    color: "#DB2777",
    bg: "#FDF2F8",
    icon: Sparkles,
    links: [
      { label: "Explore Fun & Facts", href: "/fun-facts" },
    ],
  },
];

const quickLinks = [
  { label: "Home",          href: "/"               },
  // { label: "Courses",       href: "/courses"        },
  { label: "Blog",          href: "/blog"           },
  { label: "Q&A Practice",  href: "/question-answer" },
  { label: "About Us",      href: "/about"          },
  { label: "Careers",       href: "/careers"        },
  { label: "Contact Us",    href: "/contact"        },
];

const courseLinks = [
  { label: "CBSE Class 6",  href: "/courses/cbse-class-6"  },
  { label: "CBSE Class 7",  href: "/courses/cbse-class-7"  },
  { label: "CBSE Class 8",  href: "/courses/cbse-class-8"  },
  { label: "CBSE Class 9",  href: "/courses/cbse-class-9"  },
  { label: "CBSE Class 10", href: "/courses/cbse-class-10" },
  { label: "Coding Course", href: "/coding"                },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61586000617763",
    color: "#1877F2",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/skillsnaplearning",
    color: "#E1306C",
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
    color: "#000000",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@SkillSnaplearning",
    color: "#FF0000",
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
    color: "#E60023",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/skillsnap-learning-pvt-ltd/",
    color: "#0A66C2",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919311933962",
    color: "#25D366",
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
    color: "#26A5E4",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

// ── Design Tokens ────────────────────────────────────────────────────────────
const BLUE      = "#1A3A8F";
const DARK2     = "#111827";
const MUTED_TXT = "#9CA3AF";
const BORDER_C  = "rgba(255,255,255,0.08)";

// ── Footer Component ─────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer style={{ background: DARK2, color: "#E5E7EB", fontFamily: "'Geist', 'Inter', system-ui, sans-serif" }}>
      <style>{`
        @media (max-width: 768px) {
          .footer-top-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .footer-study-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0 24px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-study-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0 16px !important;
          }
        }
        @media (max-width: 768px) {
          .footer-body {
            padding: 40px 20px 32px !important;
          }
        }
      `}</style>
      {/* ── Top CTA Band ── */}
      <div
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #2D5BE3 50%, #1e4fd8 100%)`,
          padding: "20px clamp(16px, 4vw, 40px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative circles */}
        <div style={{
          position: "absolute", top: -60, right: -60, width: 220, height: 220,
          borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", bottom: -40, left: "30%", width: 140, height: 140,
          borderRadius: "50%", background: "rgba(255,255,255,0.04)", pointerEvents: "none"
        }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24, position: "relative" }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", color: "rgba(255,255,255,0.65)", textTransform: "uppercase", marginBottom: 8 }}>
              Start Learning Today
            </p>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.25 }}>
              Book a Free Demo Class
            </h2>
            <p style={{ marginTop: 8, color: "rgba(255,255,255,0.75)", fontSize: 15, margin: "8px 0 0" }}>
              Trusted by 10,000+ CBSE students
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              href="/contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "white", color: BLUE,
                padding: "13px 28px", borderRadius: 10,
                fontWeight: 700, fontSize: 14, textDecoration: "none",
                boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                transition: "transform 0.15s",
              }}
            >
              <Phone size={15} />
              Talk to a Mentor
            </Link>
            <Link
              href="/contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(255,255,255,0.15)", color: "white",
                border: "1.5px solid rgba(255,255,255,0.35)",
                padding: "13px 28px", borderRadius: 10,
                fontWeight: 600, fontSize: 14, textDecoration: "none",
              }}
            >
              Get Free Demo
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Footer Body ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 40px 48px" }} className="footer-body">

        {/* Top row: brand + quick links + courses */}
        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 1fr", gap: 48, marginBottom: 56, paddingBottom: 48, borderBottom: `1px solid ${BORDER_C}` }}
          className="footer-top-grid"
        >

          {/* Brand col */}
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <img src="/skillsnap-logo.svg" alt="SkillSnap Learning" style={{ height: 40, marginBottom: 20 }} />
            </Link>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: MUTED_TXT, marginBottom: 28, maxWidth: 270 }}>
              India's trusted CBSE learning platform for Classes 6–10. Expert teachers, structured content, and real results.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {[
                { icon: Phone, text: "+91 98765 43210"          },
                { icon: Mail,  text: "info@skillsnaplearning.com"       },
                { icon: MapPin, text: "Gurgaon, Haryana, India" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: MUTED_TXT }}>
                  <Icon size={14} style={{ color: "#6B7280", flexShrink: 0 }} />
                  {text}
                </div>
              ))}
            </div>
            {/* Social icons */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {socials.map(({ label, href, icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    width: 36, height: 36, borderRadius: 8,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: MUTED_TXT, textDecoration: "none",
                    transition: "background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = color;
                    el.style.borderColor = color;
                    el.style.color = "white";
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,255,255,0.07)";
                    el.style.borderColor = "rgba(255,255,255,0.1)";
                    el.style.color = MUTED_TXT;
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: MUTED_TXT, marginBottom: 20 }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {quickLinks.map((l) => (
                <Link key={l.href} href={l.href} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 14, color: "#D1D5DB", textDecoration: "none",
                  padding: "6px 0", transition: "color 0.15s",
                }}>
                  <ChevronRight size={12} style={{ color: "#4B5563" }} />
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Our Courses */}
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: MUTED_TXT, marginBottom: 20 }}>
              Our Courses
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {courseLinks.map((l) => (
                <span key={l.href} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 14, color: "#D1D5DB",
                  padding: "6px 0",
                }}>
                  <ChevronRight size={12} style={{ color: "#4B5563" }} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Free Study Material heading ── */}
        <div style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED_TXT, marginBottom: 8 }}>
            Explore
          </p>
          <h3 style={{ fontSize: 26, fontWeight: 800, color: "white", margin: 0 }}>
            Free Study{" "}
            <span style={{
              background: "linear-gradient(90deg, #60A5FA, #818CF8)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Material
            </span>
          </h3>
        </div>

        {/* ── Study Material — plain columnar lists ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0 40px",
          marginBottom: 56,
        }}
          className="footer-study-grid"
        >
          {footerSections.map((section) => (
            <div key={section.heading} style={{ marginBottom: 36 }}>
              {/* Heading */}
              {section.href ? (
                <Link href={section.href} style={{
                  fontSize: 12, fontWeight: 700, letterSpacing: "0.09em",
                  textTransform: "uppercase", color: section.color,
                  margin: "0 0 14px", display: "block", textDecoration: "none",
                }}>
                  {section.heading}
                </Link>
              ) : (
                <h4 style={{
                  fontSize: 12, fontWeight: 700, letterSpacing: "0.09em",
                  textTransform: "uppercase", color: section.color,
                  margin: "0 0 14px",
                }}>
                  {section.heading}
                </h4>
              )}

              {/* Links */}
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      fontSize: 13.5,
                      color: MUTED_TXT,
                      textDecoration: "none",
                      padding: "4px 0",
                      transition: "color 0.12s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = MUTED_TXT; }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          borderTop: `1px solid ${BORDER_C}`,
          paddingTop: 28,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 16,
        }}>
          <p style={{ fontSize: 13, color: MUTED_TXT, margin: 0 }}>
            © {new Date().getFullYear()} SkillSnap Learning. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {[
              { label: "Privacy Policy",    href: "/privacy"  },
              { label: "Terms of Service",  href: "/terms"    },
              // { label: "Refund Policy",     href: "/refund"   },
              // { label: "Sitemap",           href: "/sitemap"  },
            ].map((l) => (
              <Link key={l.href} href={l.href} style={{ fontSize: 13, color: MUTED_TXT, textDecoration: "none" }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}