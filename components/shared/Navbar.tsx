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

const ChevronRight = ({ color = "#666885" }: { color?: string }) => (
  <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.76831 5C5.76858 5.46944 5.58239 5.91977 5.25067 6.25195L1.50191 10L0 8.49738L3.49738 5L0 1.50262L1.50191 -1.19209e-06L5.24997 3.74805C5.41434 3.91247 5.54472 4.10766 5.63366 4.32247C5.7226 4.53728 5.76835 4.76751 5.76831 5Z" fill={color} />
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

const resourceCategories = [
  { label: "NCERT E-BOOKS", slug: "ncert-ebooks" },
  { label: "CBSE",          slug: "cbse"         },
];

const resourceClassList = [
  { label: "CLASS 6",  slug: "class-6"  },
  { label: "CLASS 7",  slug: "class-7"  },
  { label: "CLASS 8",  slug: "class-8"  },
  { label: "CLASS 9",  slug: "class-9"  },
  { label: "CLASS 10", slug: "class-10" },
];

const ncertSubjects = [
  { label: "MATH",          slug: "math"          },
  { label: "SCIENCE",       slug: "science"       },
  { label: "SOCIAL SCIENCE",slug: "social-science"},
  { label: "ENGLISH",       slug: "english"       },
];

const cbseTypes = [
  { label: "NOTES",          slug: "notes"          },
  { label: "ASSIGNMENTS",    slug: "assignments"    },
  { label: "SAMPLE PAPERS",  slug: "sample-papers"  },
  { label: "PREVIOUS PAPERS",slug: "previous-papers"},
];

const moreItems = [
  { label: "ABOUT US",       href: "/about"          },
  { label: "FAQ'S",          href: "/faqs"           },
  { label: "NEWS FEED",      href: "/news"           },
  { label: "OUR CULTURE",    href: "/ourculture"        },
  { label: "CAREERS",        href: "/careers"        },
  { label: "STUDENT CORNER", href: "/students" },
  { label: "PARENT CORNER",  href: "/parents"  },
];

const courseItems = [
  { label: "CBSE CLASS 6",  href: "/courses/cbse-class-6"  },
  { label: "CBSE CLASS 7",  href: "/courses/cbse-class-7"  },
  { label: "CBSE CLASS 8",  href: "/courses/cbse-class-8"  },
  { label: "CBSE CLASS 9",  href: "/courses/cbse-class-9"  },
  { label: "CBSE CLASS 10", href: "/courses/cbse-class-10" },
  { label: "CODING COURSE", href: "/codingcourse"        },
];

const navLinks = [
  { label: "Home",                 href: "/",          hasDropdown: false, active: true  },
  { label: "COURSES",              href: "/courses",   hasDropdown: true,  active: false },
  { label: "FREE STUDY RESOURCES", href: "/free-resources", hasDropdown: true,  active: false },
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

/* ─── Desktop floating more dropdown ────────────────────────────────────── */
function MoreDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute top-full left-0 mt-2 z-50 rounded-xl p-3"
      style={{
        width: 240,
        background: "white",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.10), -2px -2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {moreItems.map((item, i) => (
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

/* ─── Mobile/tablet inline more accordion ───────────────────────────────── */
function MoreAccordion({ onClose }: { onClose: () => void }) {
  return (
    <div className="pl-4 flex flex-col gap-1 mt-1">
      {moreItems.map((item, i) => (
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

/* ─── Desktop floating resources dropdown ───────────────────────────────── */
function ResourcesDropdown({ onClose }: { onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState(resourceCategories[0].slug);
  const [activeClass, setActiveClass] = useState(resourceClassList[0].slug);

  const thirdColumnItems = activeCategory === "ncert-ebooks" ? ncertSubjects : cbseTypes;

  const getHref = (itemSlug: string) => {
    if (activeCategory === "ncert-ebooks") {
      return `/free-resources/ncert-ebooks/${activeClass}/${itemSlug}`;
    }
    return `/free-resources/cbse/${activeClass}/${itemSlug}`;
  };

  return (
    <div
      className="absolute top-full left-0 mt-2 z-50 rounded-xl p-3 flex gap-3"
      style={{
        background: "white",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.10), -2px -2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {/* Column 1: Category */}
      <div style={{ width: 200 }} className="flex flex-col">
        {resourceCategories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              onClick={() => { setActiveCategory(cat.slug); setActiveClass(resourceClassList[0].slug); }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors border-none cursor-pointer"
              style={{
                backgroundColor: isActive ? "#042F87" : "transparent",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 16,
                lineHeight: "24px",
                color: isActive ? "#F2F2F7" : "#666885",
              }}
            >
              {cat.label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ width: 1, background: "#E5E7EB", alignSelf: "stretch" }} />

      {/* Column 2: Class */}
      <div style={{ width: 160 }} className="flex flex-col">
        {resourceClassList.map((cls) => {
          const isActive = activeClass === cls.slug;
          return (
            <button
              key={cls.slug}
              onClick={() => setActiveClass(cls.slug)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors border-none cursor-pointer"
              style={{
                backgroundColor: isActive ? "#6B7DB3" : "transparent",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                lineHeight: "24px",
                color: isActive ? "#F2F2F7" : "#666885",
              }}
            >
              {cls.label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ width: 1, background: "#E5E7EB", alignSelf: "stretch" }} />

      {/* Column 3: Subjects / Types */}
      <div style={{ width: 200 }} className="flex flex-col">
        {thirdColumnItems.map((item, i) => (
          <Link
            key={item.slug}
            href={getHref(item.slug)}
            onClick={onClose}
            className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#6B7DB3] group"
            style={{
              backgroundColor: i === 0 ? "#6B7DB3" : "transparent",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                color: i === 0 ? "#F2F2F7" : "#666885",
                fontSize: 15,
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
    </div>
  );
}

/* ─── Mobile/tablet inline resources accordion ───────────────────────────── */
function ResourcesAccordion({ onClose }: { onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState(resourceCategories[0].slug);
  const [activeClass, setActiveClass] = useState(resourceClassList[0].slug);

  const thirdColumnItems = activeCategory === "ncert-ebooks" ? ncertSubjects : cbseTypes;

  const getHref = (itemSlug: string) => {
    if (activeCategory === "ncert-ebooks") {
      return `/free-resources/ncert-ebooks/${activeClass}/${itemSlug}`;
    }
    return `/free-resources/cbse/${activeClass}/${itemSlug}`;
  };

  return (
    <div className="pl-4 flex flex-col gap-2 mt-1">

      {/* Column 1: Category */}
      <div className="flex flex-col gap-1">
        {resourceCategories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              onClick={() => { setActiveCategory(cat.slug); setActiveClass(resourceClassList[0].slug); }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors border-none cursor-pointer"
              style={{
                backgroundColor: isActive ? "#042F87" : "transparent",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                lineHeight: "24px",
                color: isActive ? "#F2F2F7" : "#666885",
              }}
            >
              {cat.label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "#E5E7EB" }} />

      {/* Column 2: Class */}
      <div className="flex flex-col gap-1">
        {resourceClassList.map((cls) => {
          const isActive = activeClass === cls.slug;
          return (
            <button
              key={cls.slug}
              onClick={() => setActiveClass(cls.slug)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors border-none cursor-pointer"
              style={{
                backgroundColor: isActive ? "#6B7DB3" : "transparent",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                lineHeight: "24px",
                color: isActive ? "#F2F2F7" : "#666885",
              }}
            >
              {cls.label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "#E5E7EB" }} />

      {/* Column 3: Subjects / Types */}
      <div className="flex flex-col gap-1">
        {thirdColumnItems.map((item, i) => (
          <Link
            key={item.slug}
            href={getHref(item.slug)}
            onClick={onClose}
            className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#6B7DB3] group"
            style={{
              backgroundColor: i === 0 ? "#6B7DB3" : "transparent",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                color: i === 0 ? "#F2F2F7" : "#666885",
                fontSize: 15,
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

    </div>
  );
}

/* ─── Main Navbar ────────────────────────────────────────────────────────── */
interface NavbarProps {
  activePage?: string;
  showEnrollButton?: boolean;
  showMobileMenu?: boolean;
  customCta?: {
    type: string;
    text: string;
    href: string;
  };
  ctaText?: string;
  ctaHref?: string;
}

export default function Navbar({ activePage, showEnrollButton = true, showMobileMenu, customCta, ctaText, ctaHref }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopCoursesOpen, setDesktopCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [desktopResourcesOpen, setDesktopResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [desktopMoreOpen, setDesktopMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const desktopCoursesRef = useRef<HTMLDivElement>(null);
  const desktopResourcesRef = useRef<HTMLDivElement>(null);
  const desktopMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (desktopCoursesRef.current && !desktopCoursesRef.current.contains(e.target as Node)) {
        setDesktopCoursesOpen(false);
      }
      if (desktopResourcesRef.current && !desktopResourcesRef.current.contains(e.target as Node)) {
        setDesktopResourcesOpen(false);
      }
      if (desktopMoreRef.current && !desktopMoreRef.current.contains(e.target as Node)) {
        setDesktopMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      setMobileCoursesOpen(false);
      setMobileResourcesOpen(false);
      setMobileMoreOpen(false);
    }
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
              if (link.label === "FREE STUDY RESOURCES") {
                return (
                  <div key="FREE STUDY RESOURCES" className="relative" ref={desktopResourcesRef}>
                    <button
                      onClick={() => setDesktopResourcesOpen((o) => !o)}
                      className={`flex items-center gap-1 px-[10px] py-[6px] transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "border-b-2 border-[#042F87] text-[#042F87]" : "text-[#343654] hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "18px", lineHeight: "27px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={desktopResourcesOpen} />
                    </button>
                    {desktopResourcesOpen && (
                      <ResourcesDropdown onClose={() => setDesktopResourcesOpen(false)} />
                    )}
                  </div>
                );
              }
              if (link.label === "MORE") {
                return (
                  <div key="MORE" className="relative" ref={desktopMoreRef}>
                    <button
                      onClick={() => setDesktopMoreOpen((o) => !o)}
                      className={`flex items-center gap-1 px-[10px] py-[6px] transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "border-b-2 border-[#042F87] text-[#042F87]" : "text-[#343654] hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "18px", lineHeight: "27px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={desktopMoreOpen} />
                    </button>
                    {desktopMoreOpen && (
                      <MoreDropdown onClose={() => setDesktopMoreOpen(false)} />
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
          <div className="flex items-center gap-6 xl:ml-10 xl:mr-[-120px]">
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
              if (link.label === "FREE STUDY RESOURCES") {
                return (
                  <div key="FREE STUDY RESOURCES">
                    <button
                      onClick={() => setMobileResourcesOpen((o) => !o)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "bg-blue-50 text-[#042F87]" : "text-[#343654] hover:bg-gray-50 hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={mobileResourcesOpen} />
                    </button>
                    {mobileResourcesOpen && (
                      <ResourcesAccordion onClose={() => setMenuOpen(false)} />
                    )}
                  </div>
                );
              }
              if (link.label === "MORE") {
                return (
                  <div key="MORE">
                    <button
                      onClick={() => setMobileMoreOpen((o) => !o)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors bg-transparent border-none cursor-pointer ${
                        link.active ? "bg-blue-50 text-[#042F87]" : "text-[#343654] hover:bg-gray-50 hover:text-[#042F87]"
                      }`}
                      style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
                    >
                      {link.label}
                      <ChevronDown rotated={mobileMoreOpen} />
                    </button>
                    {mobileMoreOpen && (
                      <MoreAccordion onClose={() => setMenuOpen(false)} />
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
                className="md:hidden flex items-center justify-center w-full rounded-[10px] bg-[#FE6006] hover:bg-[#d94f00] transition-colors py-3"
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
