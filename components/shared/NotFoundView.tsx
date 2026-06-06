import Link from "next/link";
import {
  Home,
  ArrowRight,
  Compass,
  BookOpen,
  Calculator,
  FlaskConical,
  Code2,
  Atom,
  GraduationCap,
  Sparkles,
  MessageSquare,
  Newspaper,
  Phone,
} from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ScrollToTop from "@/components/shared/ScrollToTop";

// ── Design tokens (matching the SkillSnap theme) ─────────────────────────────
const BLUE = "#1A3A8F";
const BLUE_LIGHT = "#EEF3FF";
const TEXT = "#1C2333";
const MUTED = "#6B7280";

// ── Floating subject icons — the "product" (Class 6–10 academics + coding) ───
const floatingIcons = [
  { Icon: BookOpen,      color: "#1A3A8F", bg: "#EEF3FF", top: "12%", left: "8%",  size: 26, delay: "0s",   dur: "5s"   },
  { Icon: Calculator,    color: "#0E9F6E", bg: "#ECFDF5", top: "22%", left: "84%", size: 28, delay: "0.4s", dur: "5.6s" },
  { Icon: FlaskConical,  color: "#F59E0B", bg: "#FFF7E6", top: "62%", left: "6%",  size: 24, delay: "0.8s", dur: "4.6s" },
  { Icon: Code2,         color: "#7C3AED", bg: "#F5F3FF", top: "70%", left: "88%", size: 28, delay: "0.2s", dur: "5.2s" },
  { Icon: Atom,          color: "#3B6FE8", bg: "#EEF3FF", top: "40%", left: "92%", size: 22, delay: "0.6s", dur: "6s"   },
  { Icon: GraduationCap, color: "#EF4444", bg: "#FFF0F0", top: "82%", left: "20%", size: 26, delay: "1s",   dur: "4.8s" },
  { Icon: Sparkles,      color: "#F59E0B", bg: "#FFF7E6", top: "16%", left: "70%", size: 20, delay: "0.5s", dur: "5.4s" },
];

// ── Quick links matching the navbar ──────────────────────────────────────────
const quickLinks = [
  { label: "Explore Courses", href: "/courses",        Icon: GraduationCap },
  { label: "Study Material",  href: "/cbse-board",      Icon: BookOpen      },
  { label: "Q&A Practice",    href: "/question-answer", Icon: MessageSquare },
  { label: "Read the Blog",   href: "/blog",            Icon: Newspaper     },
];

// CSS animations (kept inline so the page is fully server-rendered — no JS needed
// for the 404 hero to appear and animate, which matters on the not-found path).
const styles = `
@keyframes ssFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
@keyframes ssFloat  { 0%,100% { transform: translateY(0) rotate(-5deg); } 50% { transform: translateY(-14px) rotate(5deg); } }
@keyframes ssPulse  { 0%,100% { transform: scale(1); opacity: .55; } 50% { transform: scale(1.18); opacity: .9; } }
@keyframes ssSpin   { to { transform: rotate(360deg); } }
@keyframes ssWobble { 0%,100% { transform: rotate(-10deg); } 50% { transform: rotate(14deg); } }
@keyframes ssPop    { 0% { opacity: 0; transform: scale(.6); } 100% { opacity: 1; transform: scale(1); } }
.ss-fade { opacity: 0; animation: ssFadeUp .6s cubic-bezier(.22,1,.36,1) forwards; }
.ss-float-wrap { opacity: 0; animation: ssPop .5s ease forwards; }
.ss-float { animation: ssFloat ease-in-out infinite; }
.ss-orb { animation: ssPulse ease-in-out infinite; }
.ss-ring { animation: ssSpin 18s linear infinite; }
.ss-compass { animation: ssWobble 5s ease-in-out infinite; transform-origin: center; }
@media (prefers-reduced-motion: reduce) {
  .ss-fade, .ss-float-wrap, .ss-float, .ss-orb, .ss-ring, .ss-compass { animation: none !important; opacity: 1 !important; }
}
`;

export default function NotFoundView() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-poppins" style={{ color: TEXT }}>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <ScrollToTop />
      <Navbar />

      <main className="relative flex-1 overflow-hidden">
        {/* ── Soft background wash ── */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1200px 500px at 50% -10%, #EEF3FF 0%, rgba(238,243,255,0) 60%), linear-gradient(180deg, #FFFFFF 0%, #F7F9FF 100%)",
          }}
        />
        {/* ── Animated orbs ── */}
        <div
          aria-hidden
          className="ss-orb absolute -z-10 rounded-full blur-3xl"
          style={{ width: 380, height: 380, top: -80, left: -100, background: "rgba(26,58,143,0.10)", animationDuration: "9s" }}
        />
        <div
          aria-hidden
          className="ss-orb absolute -z-10 rounded-full blur-3xl"
          style={{ width: 320, height: 320, bottom: -60, right: -80, background: "rgba(245,158,11,0.12)", animationDuration: "11s", animationDelay: "1s" }}
        />

        {/* ── Floating subject icons ── */}
        {floatingIcons.map(({ Icon, color, bg, top, left, size, delay, dur }, i) => (
          <div
            key={i}
            aria-hidden
            className="ss-float-wrap hidden sm:block absolute"
            style={{ top, left, animationDelay: delay }}
          >
            <div
              className="ss-float flex items-center justify-center rounded-2xl shadow-sm"
              style={{
                width: size + 26,
                height: size + 26,
                background: bg,
                border: "1px solid rgba(0,0,0,0.04)",
                animationDuration: dur,
                animationDelay: delay,
              }}
            >
              <Icon size={size} style={{ color }} />
            </div>
          </div>
        ))}

        {/* ── Content ── */}
        <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center sm:py-24">
          {/* Badge */}
          <div
            className="ss-fade mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold"
            style={{ background: BLUE_LIGHT, color: BLUE, animationDelay: "0.05s" }}
          >
            <Compass size={15} />
            Lost in the syllabus?
          </div>

          {/* Animated 404 */}
          <div className="ss-fade flex items-center justify-center gap-3 sm:gap-5" style={{ animationDelay: "0.15s" }}>
            <Digit>4</Digit>

            {/* The "0" → a searching compass inside a rotating dashed ring */}
            <div className="relative flex items-center justify-center" style={{ width: 150, height: 150 }}>
              <div
                className="ss-ring absolute inset-0 rounded-full"
                style={{ border: `3px dashed ${BLUE}`, opacity: 0.35 }}
              />
              <div
                className="flex items-center justify-center rounded-full shadow-[0_18px_50px_rgba(26,58,143,0.28)]"
                style={{ width: 116, height: 116, background: `linear-gradient(135deg, ${BLUE} 0%, #3B6FE8 100%)` }}
              >
                <div className="ss-compass">
                  <Compass size={56} className="text-white" strokeWidth={1.6} />
                </div>
              </div>
            </div>

            <Digit>4</Digit>
          </div>

          {/* Heading */}
          <h1 className="ss-fade mt-8 text-3xl font-extrabold sm:text-4xl" style={{ color: "#0B1F4B", animationDelay: "0.25s" }}>
            This page skipped class.
          </h1>

          {/* Subtext */}
          <p
            className="ss-fade mt-3 max-w-md text-[15px] leading-relaxed sm:text-base"
            style={{ color: MUTED, animationDelay: "0.33s" }}
          >
            The lesson you’re looking for has moved, finished, or never existed.
            Don’t worry — let’s get you back to learning.
          </p>

          {/* CTAs */}
          <div className="ss-fade mt-8 flex flex-col items-center gap-3 sm:flex-row" style={{ animationDelay: "0.41s" }}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[14.5px] font-bold text-white transition-all hover:-translate-y-0.5"
              style={{ background: BLUE, boxShadow: "0 6px 18px rgba(26,58,143,0.30)", textDecoration: "none" }}
            >
              <Home size={17} />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[14.5px] font-semibold transition-all hover:bg-[#F0F4FF]"
              style={{ color: BLUE, border: `1.5px solid ${BLUE}`, textDecoration: "none" }}
            >
              <Phone size={16} />
              Talk to a Mentor
            </Link>
          </div>

          {/* Quick links */}
          <div className="ss-fade mt-12 w-full" style={{ animationDelay: "0.49s" }}>
            <p className="mb-4 text-[12px] font-bold uppercase tracking-[1px]" style={{ color: MUTED }}>
              Popular Destinations
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickLinks.map(({ label, href, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col items-center gap-2 rounded-2xl border bg-white px-4 py-5 transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(11,31,75,0.10)]"
                  style={{ borderColor: "#E8ECF4", textDecoration: "none" }}
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: BLUE_LIGHT }}
                  >
                    <Icon size={20} style={{ color: BLUE }} />
                  </span>
                  <span className="flex items-center gap-1 text-[13px] font-semibold" style={{ color: TEXT }}>
                    {label}
                    <ArrowRight
                      size={13}
                      className="opacity-0 -translate-x-1 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      style={{ color: BLUE }}
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// ── Big gradient digit ───────────────────────────────────────────────────────
function Digit({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="select-none text-[110px] font-extrabold leading-none sm:text-[150px]"
      style={{
        background: "linear-gradient(135deg, #1A3A8F 0%, #3B6FE8 55%, #6B8FF0 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {children}
    </span>
  );
}
