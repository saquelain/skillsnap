"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const ChevronDown = ({ rotated = false }: { rotated?: boolean }) => (
  <svg
    width="20" height="20" viewBox="0 0 20 20" fill="none"
    className={`transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}
  >
    <path d="M5 7.5L10 12.5L15 7.5" stroke="#666885" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HamburgerIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M5.41463 9.33242H26.7064C27.4543 9.33242 28.0606 8.73546 28.0606 7.99908C28.0606 7.26271 27.4543 6.66575 26.7064 6.66575H5.41463C4.66679 6.66575 4.06055 7.26271 4.06055 7.99908C4.06055 8.73546 4.66679 9.33242 5.41463 9.33242Z" fill="#202E3F" />
    <path d="M5.4159 17.3337H26.6413C27.4231 17.3337 28.0568 16.7368 28.0568 16.0004C28.0568 15.264 27.4231 14.6671 26.6413 14.6671H5.4159C4.6342 14.6671 4.00049 15.264 4.00049 16.0004C4.00049 16.7368 4.6342 17.3337 5.4159 17.3337Z" fill="#202E3F" />
    <path d="M26.7483 25.3333H5.39462C4.66942 25.3333 4.08154 24.7364 4.08154 24C4.08154 23.2636 4.66942 22.6667 5.39462 22.6667H26.7483C27.4735 22.6667 28.0613 23.2636 28.0613 24C28.0613 24.7364 27.4735 25.3333 26.7483 25.3333Z" fill="#202E3F" />
  </svg>
);

const CloseIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M8 8L24 24M24 8L8 24" stroke="#202E3F" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const courseItems = [
  { label: "CBSE CLASS 6",  href: "/courses/cbse-class-6"  },
  { label: "CBSE CLASS 7",  href: "/courses/cbse-class-7"  },
  { label: "CBSE CLASS 8",  href: "/courses/cbse-class-8"  },
  { label: "CBSE CLASS 9",  href: "/courses/cbse-class-9"  },
  { label: "CBSE CLASS 10", href: "/courses/cbse-class-10" },
  { label: "CODING COURSE", href: "/courses/coding"        },
];

const navLinks = [
  { label: "Home",                 href: "/",          hasDropdown: false, active: true  },
  { label: "COURSES",              href: "/courses",   hasDropdown: true,  active: false },
  { label: "FREE STUDY RESOURCES", href: "/resources", hasDropdown: true,  active: false },
  { label: "BLOG",                 href: "/blog",      hasDropdown: false, active: false },
  { label: "MORE",                 href: "#",          hasDropdown: true,  active: false },
];

/* ─── Desktop floating course dropdown ──────────────────────────────────── */
function CourseDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute top-full left-0 mt-2 z-50 rounded-xl p-3"
      style={{
        width: 240,
        background: "white",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.10), -2px -2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {courseItems.map((item, i) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#042F87] group"
          style={{
            backgroundColor: i === 0 ? "#042F87" : "transparent",
            opacity: 0.9,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              color: i === 0 ? "#F2F2F7" : "#666885",
              fontSize: 16,
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              lineHeight: "24px",
            }}
            className="group-hover:text-[#F2F2F7]"
          >
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ─── Mobile/tablet inline course accordion ─────────────────────────────── */
function CourseAccordion({ onClose }: { onClose: () => void }) {
  return (
    <div className="pl-4 flex flex-col gap-1 mt-1">
      {courseItems.map((item, i) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#042F87] group"
          style={{
            backgroundColor: i === 0 ? "#042F87" : "transparent",
            opacity: 0.9,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              color: i === 0 ? "#F2F2F7" : "#666885",
              fontSize: 16,
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              lineHeight: "24px",
            }}
            className="group-hover:text-[#F2F2F7]"
          >
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ─── Main Navbar ────────────────────────────────────────────────────────── */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopCoursesOpen, setDesktopCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const desktopCoursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (desktopCoursesRef.current && !desktopCoursesRef.current.contains(e.target as Node)) {
        setDesktopCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  useEffect(() => {
    if (!menuOpen) setMobileCoursesOpen(false);
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 w-full"
        style={{ background: "rgba(255, 255, 255, 0.50)", backdropFilter: "blur(8px)" }}
      >
        {/* Main bar */}
        <div
          className="flex items-center justify-between w-full h-[80px] px-4 lg:h-[88px] xl:h-[112px] xl:px-[180px]"
          style={{ maxWidth: "1920px", margin: "0 auto" }}
        >
          {/* LEFT: Hamburger + Logo */}
          <div className="flex items-center gap-3 flex-1 xl:flex-none">
            <button
              className="xl:hidden flex items-center justify-center w-12 h-12 rounded-full hover:bg-black/5 transition-colors flex-shrink-0"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
            <Link href="/" className="flex-shrink-0">
              <img
                src="/skillsnap-logo.svg"
                alt="SkillSnap Learning"
                className="w-auto object-contain h-[36px] sm:h-[40px] lg:h-[50px] xl:h-[80px] xl:mr-10 xl:ml-[-80px]"
              />
            </Link>
          </div>

          {/* CENTER: Nav links — desktop only (xl+) */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              if (link.label === "COURSES") {
                return (
                  <div key="COURSES" className="relative" ref={desktopCoursesRef}>
                    <button
                      onClick={() => setDesktopCoursesOpen((o) => !o)}
                      className={`flex items-center gap-1 px-[10px] py-[6px] transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "border-b-2 border-[#042F87] text-[#042F87]" : "text-[#343654] hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "18px", lineHeight: "27px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={desktopCoursesOpen} />
                    </button>
                    {desktopCoursesOpen && (
                      <CourseDropdown onClose={() => setDesktopCoursesOpen(false)} />
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`flex items-center gap-1 px-[10px] py-[6px] transition-colors ${
                    link.active ? "border-b-2 border-[#042F87] text-[#042F87]" : "text-[#343654] hover:text-[#042F87]"
                  }`}
                  style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "18px", lineHeight: "27px", textDecoration: "none" }}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown />}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: CTA Buttons */}
          <div className="flex items-center gap-6 xl:ml-10 xl:mr-1">
            <Link
              href="/download"
              className="flex items-center justify-center rounded-[10px] flex-shrink-0 bg-[#042F87] hover:bg-[#031f5c] transition-colors px-3 py-2 text-sm sm:px-[30px] sm:py-3 sm:text-base xl:px-10 xl:py-4"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, lineHeight: "24px", color: "#E2E0E5", whiteSpace: "nowrap", textDecoration: "none" }}
            >
              Download App
            </Link>
            <Link
              href="/contact"
              className="hidden md:flex lg:flex items-center xl:flex items-center justify-center rounded-[10px] bg-[#FE6006] hover:bg-[#d94f00] transition-colors px-10 py-4"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px", color: "#E2E0E5", whiteSpace: "nowrap", textDecoration: "none" }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet Hamburger Menu */}
        {menuOpen && (
          <div
            className="xl:hidden border-t border-gray-100 px-4 py-4 flex flex-col gap-1"
            style={{ background: "rgba(255, 255, 255, 0.97)", backdropFilter: "blur(8px)" }}
          >
            {navLinks.map((link) => {
              if (link.label === "COURSES") {
                return (
                  <div key="COURSES">
                    <button
                      onClick={() => setMobileCoursesOpen((o) => !o)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "bg-blue-50 text-[#042F87]" : "text-[#343654] hover:bg-gray-50 hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={mobileCoursesOpen} />
                    </button>
                    {mobileCoursesOpen && (
                      <CourseAccordion onClose={() => setMenuOpen(false)} />
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg transition-colors ${
                    link.active ? "bg-blue-50 text-[#042F87]" : "text-[#343654] hover:bg-gray-50 hover:text-[#042F87]"
                  }`}
                  style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px", textDecoration: "none" }}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown />}
                </Link>
              );
            })}

            <div className="mt-3 pt-3 border-t border-gray-100">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full rounded-[10px] bg-[#FE6006] hover:bg-[#d94f00] transition-colors py-3"
                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px", color: "#E2E0E5", textDecoration: "none" }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-[80px] lg:h-[88px] xl:h-[112px]" />
    </>
  );
}
