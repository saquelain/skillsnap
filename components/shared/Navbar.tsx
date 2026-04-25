"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const ChevronDown = ({ rotated = false }: { rotated?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
    className={`transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}>
    <path d="M5 7.5L10 12.5L15 7.5" stroke="#666885" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRight = ({ color = "#666885" }: { color?: string }) => (
  <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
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

// ── Data ────────────────────────────────────────────────────────────────────

const classes = [
  { label: "CLASS 6",  slug: "class-6"  },
  { label: "CLASS 7",  slug: "class-7"  },
  { label: "CLASS 8",  slug: "class-8"  },
  { label: "CLASS 9",  slug: "class-9"  },
  { label: "CLASS 10", slug: "class-10" },
];

const cbseTypes = [
  { label: "NOTES",           slug: "notes"           },
  { label: "ASSIGNMENTS",     slug: "assignments"     },
  { label: "SAMPLE PAPERS",   slug: "sample-papers"   },
  { label: "PREVIOUS PAPERS", slug: "previous-papers" },
];

const subjects = [
  { label: "MATHS",          slug: "maths"          },
  { label: "SCIENCE",        slug: "science"        },
  { label: "SOCIAL SCIENCE", slug: "social-science" },
  { label: "ENGLISH",        slug: "english"        },
];

const englishCategories = [
  { label: "ESSAY",   slug: "essay"   },
  { label: "SPEECH",  slug: "speech"  },
  { label: "GRAMMAR", slug: "grammar" },
];

const grammarTopics = [
  { label: "TENSE",         slug: "tense"         },
  { label: "PRESENT TENSE", slug: "present-tense" },
  { label: "PAST TENSE",    slug: "past-tense"    },
  { label: "FUTURE TENSE",  slug: "future-tense"  },
];

// sections that use class → subject structure
const classSections = [
  { label: "CBSE BOARD",       slug: "cbse-board",      thirdCol: cbseTypes,  thirdPrefix: (cls: string, item: string) => `/cbse-board/${cls}-${item}` },
  { label: "NCERT SOLUTIONS",  slug: "ncert-solutions", thirdCol: subjects,   thirdPrefix: (cls: string, item: string) => `/ncert-solutions/${cls}-${item}` },
  { label: "MCQs",             slug: "mcqs",            thirdCol: subjects,   thirdPrefix: (cls: string, item: string) => `/mcqs/${cls}-${item}` },
  { label: "WORKSHEET",        slug: "worksheet",       thirdCol: subjects,   thirdPrefix: (cls: string, item: string) => `/worksheet/${cls}-${item}` },
];

const moreItems = [
  { label: "ABOUT US",       href: "/about"      },
  { label: "FAQ'S",          href: "/faqs"       },
  { label: "NEWS FEED",      href: "/news"       },
  { label: "OUR CULTURE",    href: "/ourculture" },
  { label: "CAREERS",        href: "/careers"    },
  { label: "STUDENT CORNER", href: "/students"   },
  { label: "PARENT CORNER",  href: "/parents"    },
];

const courseItems = [
  { label: "CBSE CLASS 6",  href: "/courses/cbse-class-6"  },
  { label: "CBSE CLASS 7",  href: "/courses/cbse-class-7"  },
  { label: "CBSE CLASS 8",  href: "/courses/cbse-class-8"  },
  { label: "CBSE CLASS 9",  href: "/courses/cbse-class-9"  },
  { label: "CBSE CLASS 10", href: "/courses/cbse-class-10" },
  { label: "CODING COURSE", href: "/codingcourse"          },
];

// ── Shared column renderer ──────────────────────────────────────────────────

function EssaySpeechLink({ href, label, onClose }: { href: string; label: string; onClose: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ width: 200 }} className="flex flex-col">
      <Link
        href={href}
        onClick={onClose}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "block",
          width: "100%",
          padding: "12px 16px",
          borderRadius: "6px",
          backgroundColor: hovered ? "#042F87" : "transparent",
          textDecoration: "none",
          transition: "background-color 0.15s",
        }}
      >
        <span style={{
          color: hovered ? "#F2F2F7" : "#666885",
          fontSize: 15,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 500,
          lineHeight: "24px",
          transition: "color 0.15s",
        }}>
          VIEW ALL {label}
        </span>
      </Link>
    </div>
  );
}

function Col<T extends { label: string; value?: string; slug?: string }>({
  items,
  activeIndex,
  onHover,
  onClick,
  getHref,
  width = 200,
  activeColor = "#042F87",
}: {
  items: T[];
  activeIndex: number;
  onHover?: (i: number) => void;
  onClick?: (i: number) => void;
  getHref?: (item: T, i: number) => string;
  width?: number;
  activeColor?: string;
}) {
  return (
    <div style={{ width }} className="flex flex-col">
      {items.map((item, i) => {
        const isActive = activeIndex === i;
        const href = getHref?.(item, i);

        const sharedStyle = {
          backgroundColor: isActive ? activeColor : "transparent",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 500,
          fontSize: 15,
          lineHeight: "24px",
          color: isActive ? "#F2F2F7" : "#666885",
          textDecoration: "none",
        };

        const sharedClassName = "w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors border-none cursor-pointer";

        if (href) {
          return (
            <Link
              key={item.label}
              href={href}
              onMouseEnter={() => onHover?.(i)}
              className={sharedClassName}
              style={sharedStyle}
            >
              {item.label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </Link>
          );
        }

        return (
          <button
            key={item.label}
            onMouseEnter={() => onHover?.(i)}
            onClick={() => onClick?.(i)}
            className={sharedClassName}
            style={sharedStyle}
          >
            {item.label}
            <ChevronRight color={isActive ? "white" : "#666885"} />
          </button>
        );
      })}
    </div>
  );
}

function LinkCol<T extends { label: string; slug: string }>({
  items,
  getHref,
  onClose,
  width = 200,
}: {
  items: T[];
  getHref: (slug: string) => string;
  onClose: () => void;
  width?: number;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div style={{ width }} className="flex flex-col">
      {items.map((item, i) => {
        const isHovered = hoveredIndex === i;
        return (
          <Link
            key={item.slug}
            href={getHref(item.slug)}
            onClick={onClose}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="block w-full px-4 py-3 rounded-md transition-colors"
            style={{
              backgroundColor: isHovered ? "#042F87" : "transparent",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                color: isHovered ? "#F2F2F7" : "#666885",
                fontSize: 15,
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                lineHeight: "24px",
              }}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

const Divider = () => (
  <div style={{ width: 1, background: "#E5E7EB", alignSelf: "stretch" }} />
);

// ── Desktop Resources Dropdown ──────────────────────────────────────────────

function ResourcesDropdown({ onClose }: { onClose: () => void }) {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeClassIndex, setActiveClassIndex] = useState(0);
  const [activeEnglishIndex, setActiveEnglishIndex] = useState(0);

  const activeSection = classSections[activeSectionIndex];
  const activeClass = classes[activeClassIndex];
  const isEnglish = activeSectionIndex === 4; // English is index 4

  return (
    <div
      className="absolute top-full left-0 mt-2 z-50 rounded-xl p-3 flex gap-3"
      style={{
        background: "white",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.10), -2px -2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {/* Column 1: Section */}
      <div style={{ width: 200 }} className="flex flex-col">
        {/* Class sections */}
        {classSections.map((section, i) => {
            const isActive = activeSectionIndex === i;
            return (
                <Link
                key={section.slug}
                href={`/${section.slug}`}
                onMouseEnter={() => { setActiveSectionIndex(i); setActiveClassIndex(0); setActiveEnglishIndex(0); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors"
                style={{
                    backgroundColor: isActive ? "#042F87" : "transparent",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: 15,
                    lineHeight: "24px",
                    color: isActive ? "#F2F2F7" : "#666885",
                    textDecoration: "none",
                }}
                >
                {section.label}
                <ChevronRight color={isActive ? "white" : "#666885"} />
                </Link>
            );
            })}

            {/* English button — also make it a Link */}
            {(() => {
            const isActive = activeSectionIndex === 4;
            return (
                <Link
                href="/english"
                onMouseEnter={() => { setActiveSectionIndex(4); setActiveClassIndex(0); setActiveEnglishIndex(0); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-md transition-colors"
                style={{
                    backgroundColor: isActive ? "#042F87" : "transparent",
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 500,
                    fontSize: 15,
                    lineHeight: "24px",
                    color: isActive ? "#F2F2F7" : "#666885",
                    textDecoration: "none",
                }}
                >
                ENGLISH
                <ChevronRight color={isActive ? "white" : "#666885"} />
                </Link>
            );
            })()}
      </div>

      <Divider />

      {/* Column 2 */}
      {!isEnglish ? (
        <Col
          items={classes}
          activeIndex={activeClassIndex}
          onHover={setActiveClassIndex}
          activeColor="#042F87"
          width={160}
          getHref={(item) => `/${classSections[activeSectionIndex]?.slug}/${item.slug}`}
        />
      ) : (
        <Col
          items={englishCategories}
          activeIndex={activeEnglishIndex}
          onHover={setActiveEnglishIndex}
          activeColor="#042F87"
          width={160}
          getHref={(item) => `/english/${item.slug}`}
        />
      )}

      <Divider />

      {/* Column 3 */}
      {!isEnglish ? (
        <LinkCol
          items={activeSection.thirdCol}
          getHref={(slug) => activeSection.thirdPrefix(activeClass.slug, slug)}
          onClose={onClose}
        />
      ) : activeEnglishIndex === 2 ? (
        // Grammar → show grammar topics
        <LinkCol
          items={grammarTopics}
          getHref={(slug) => `/english/grammar/${slug}`}
          onClose={onClose}
        />
      ) : (
        <EssaySpeechLink
          href={`/english/${englishCategories[activeEnglishIndex].slug}`}
          label={englishCategories[activeEnglishIndex].label}
          onClose={onClose}
        />
      )}
    </div>
  );
}

// ── Mobile Resources Accordion ──────────────────────────────────────────────

function ResourcesAccordion({ onClose }: { onClose: () => void }) {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeClassIndex, setActiveClassIndex] = useState(0);
  const [activeEnglishIndex, setActiveEnglishIndex] = useState(0);
  const isEnglish = activeSectionIndex === 4;
  const activeSection = classSections[activeSectionIndex] ?? null;
  const activeClass = classes[activeClassIndex];

  const allSections = [
    ...classSections.map((s, i) => ({ label: s.label, index: i })),
    { label: "ENGLISH", index: 4 },
  ];

  return (
    <div className="pl-4 flex flex-col gap-2 mt-1">
      {/* Section picker */}
      <div className="flex flex-col gap-1">
        {allSections.map(({ label, index }) => {
          const isActive = activeSectionIndex === index;
          return (
            <button
              key={label}
              onClick={() => { setActiveSectionIndex(index); setActiveClassIndex(0); setActiveEnglishIndex(0); }}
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
              {label}
              <ChevronRight color={isActive ? "white" : "#666885"} />
            </button>
          );
        })}
      </div>

      <div style={{ height: 1, background: "#E5E7EB" }} />

      {/* Column 2 */}
      {!isEnglish ? (
        <div className="flex flex-col gap-1">
          {classes.map((cls, i) => {
            const isActive = activeClassIndex === i;
            return (
              <button
                key={cls.slug}
                onClick={() => setActiveClassIndex(i)}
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
      ) : (
        <div className="flex flex-col gap-1">
          {englishCategories.map((cat, i) => {
            const isActive = activeEnglishIndex === i;
            return (
              <button
                key={cat.slug}
                onClick={() => setActiveEnglishIndex(i)}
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
                {cat.label}
                <ChevronRight color={isActive ? "white" : "#666885"} />
              </button>
            );
          })}
        </div>
      )}

      <div style={{ height: 1, background: "#E5E7EB" }} />

      {/* Column 3 */}
      {!isEnglish && activeSection ? (
        <div className="flex flex-col gap-1">
          {activeSection.thirdCol.map((item, i) => (
            <Link
              key={item.slug}
              href={activeSection.thirdPrefix(activeClass.slug, item.slug)}
              onClick={onClose}
              className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#6B7DB3] group"
              style={{
                backgroundColor: i === 0 ? "#6B7DB3" : "transparent",
                textDecoration: "none",
              }}
            >
              <span
                style={{ color: i === 0 ? "#F2F2F7" : "#666885", fontSize: 15, fontFamily: "Poppins, sans-serif", fontWeight: 500, lineHeight: "24px" }}
                className="group-hover:text-[#F2F2F7]"
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      ) : isEnglish && activeEnglishIndex === 2 ? (
        <div className="flex flex-col gap-1">
          {grammarTopics.map((topic, i) => (
            <Link
              key={topic.slug}
              href={`/english/grammar/${topic.slug}`}
              onClick={onClose}
              className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#6B7DB3] group"
              style={{ backgroundColor: i === 0 ? "#6B7DB3" : "transparent", textDecoration: "none" }}
            >
              <span
                style={{ color: i === 0 ? "#F2F2F7" : "#666885", fontSize: 15, fontFamily: "Poppins, sans-serif", fontWeight: 500, lineHeight: "24px" }}
                className="group-hover:text-[#F2F2F7]"
              >
                {topic.label}
              </span>
            </Link>
          ))}
        </div>
      ) : isEnglish ? (
        <div className="flex flex-col gap-1">
          <Link
            href={`/english/${englishCategories[activeEnglishIndex].slug}`}
            onClick={onClose}
            className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#6B7DB3] group"
            style={{ backgroundColor: "#6B7DB3", textDecoration: "none" }}
          >
            <span style={{ color: "#F2F2F7", fontSize: 15, fontFamily: "Poppins, sans-serif", fontWeight: 500, lineHeight: "24px" }}>
              VIEW ALL {englishCategories[activeEnglishIndex].label}
            </span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

// ── Simple dropdowns (Courses, More) ───────────────────────────────────────

function SimpleDropdown({ items, onClose }: { items: { label: string; href: string }[]; onClose: () => void }) {
  return (
    <div
      className="absolute top-full left-0 mt-2 z-50 rounded-xl p-3"
      style={{ width: 240, background: "white", boxShadow: "0px 10px 20px rgba(0,0,0,0.10), -2px -2px 20px rgba(0,0,0,0.06)" }}
    >
      {items.map((item, i) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#042F87] group"
          style={{ backgroundColor: i === 0 ? "#042F87" : "transparent", textDecoration: "none" }}
        >
          <span
            style={{ color: i === 0 ? "#F2F2F7" : "#666885", fontSize: 16, fontFamily: "Poppins, sans-serif", fontWeight: 500, lineHeight: "24px" }}
            className="group-hover:text-[#F2F2F7]"
          >
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

function SimpleAccordion({ items, onClose }: { items: { label: string; href: string }[]; onClose: () => void }) {
  return (
    <div className="pl-4 flex flex-col gap-1 mt-1">
      {items.map((item, i) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="block w-full px-4 py-3 rounded-md transition-colors hover:bg-[#042F87] group"
          style={{ backgroundColor: i === 0 ? "#042F87" : "transparent", textDecoration: "none" }}
        >
          <span
            style={{ color: i === 0 ? "#F2F2F7" : "#666885", fontSize: 16, fontFamily: "Poppins, sans-serif", fontWeight: 500, lineHeight: "24px" }}
            className="group-hover:text-[#F2F2F7]"
          >
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

// ── Navbar ──────────────────────────────────────────────────────────────────

interface NavbarProps {
  activePage?: string;
  showEnrollButton?: boolean;
  showMobileMenu?: boolean;
  customCta?: { type: string; text: string; href: string };
  ctaText?: string;
  ctaHref?: string;
}

export default function Navbar({ activePage, showEnrollButton = true, showMobileMenu, customCta, ctaText, ctaHref }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  // Desktop hover state — use timeouts to prevent flicker when moving between button and dropdown
  const [desktopCoursesOpen, setDesktopCoursesOpen] = useState(false);
  const [desktopResourcesOpen, setDesktopResourcesOpen] = useState(false);
  const [desktopMoreOpen, setDesktopMoreOpen] = useState(false);

  const coursesTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resourcesTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moreTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const makeHoverHandlers = (
    setter: (v: boolean) => void,
    timeoutRef: React.MutableRefObject<ReturnType<typeof setTimeout> | null>
  ) => ({
    onMouseEnter: () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setter(true);
    },
    onMouseLeave: () => {
      timeoutRef.current = setTimeout(() => setter(false), 150);
    },
  });

  const coursesHandlers = makeHoverHandlers(setDesktopCoursesOpen, coursesTimeout);
  const resourcesHandlers = makeHoverHandlers(setDesktopResourcesOpen, resourcesTimeout);
  const moreHandlers = makeHoverHandlers(setDesktopMoreOpen, moreTimeout);

  useEffect(() => {
    if (!menuOpen) {
      setMobileCoursesOpen(false);
      setMobileResourcesOpen(false);
      setMobileMoreOpen(false);
    }
  }, [menuOpen]);

  // cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (coursesTimeout.current) clearTimeout(coursesTimeout.current);
      if (resourcesTimeout.current) clearTimeout(resourcesTimeout.current);
      if (moreTimeout.current) clearTimeout(moreTimeout.current);
    };
  }, []);

  const navLinkStyle = {
    fontFamily: "Poppins, sans-serif",
    fontWeight: 600,
    fontSize: "18px",
    lineHeight: "27px",
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 w-full"
        style={{ background: "rgba(255, 255, 255, 0.50)", backdropFilter: "blur(8px)" }}
      >
        <div
          className="flex items-center justify-between w-full h-[64px] px-4 lg:h-[68px] xl:h-[72px] xl:px-[180px]"
          style={{ maxWidth: "1920px", margin: "0 auto" }}
        >
          {/* Logo */}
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
                className="w-auto object-contain h-[32px] sm:h-[36px] lg:h-[40px] xl:h-[68px] xl:mr-10 xl:ml-[-80px]"
              />
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden xl:flex items-center gap-1">

            <Link href="/" className="px-[10px] py-[6px] text-[#343654] hover:text-[#042F87] transition-colors" style={navLinkStyle}>
              Home
            </Link>

            {/* Courses — hover */}
            <div className="relative" {...coursesHandlers}>
              <button
                className="flex items-center gap-1 px-[10px] py-[6px] text-[#343654] hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={navLinkStyle}
              >
                COURSES <ChevronDown rotated={desktopCoursesOpen} />
              </button>
              {desktopCoursesOpen && (
                <SimpleDropdown items={courseItems} onClose={() => setDesktopCoursesOpen(false)} />
              )}
            </div>

            {/* Free Study Resources — hover */}
            <div className="relative" {...resourcesHandlers}>
              <button
                className="flex items-center gap-1 px-[10px] py-[6px] text-[#343654] hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={navLinkStyle}
              >
                FREE STUDY RESOURCES <ChevronDown rotated={desktopResourcesOpen} />
              </button>
              {desktopResourcesOpen && (
                <ResourcesDropdown onClose={() => setDesktopResourcesOpen(false)} />
              )}
            </div>

            <Link href="/blog" className="px-[10px] py-[6px] text-[#343654] hover:text-[#042F87] transition-colors" style={{ ...navLinkStyle, textDecoration: "none" }}>
              BLOG
            </Link>

            {/* More — hover */}
            <div className="relative" {...moreHandlers}>
              <button
                className="flex items-center gap-1 px-[10px] py-[6px] text-[#343654] hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={navLinkStyle}
              >
                MORE <ChevronDown rotated={desktopMoreOpen} />
              </button>
              {desktopMoreOpen && (
                <SimpleDropdown items={moreItems} onClose={() => setDesktopMoreOpen(false)} />
              )}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-6 xl:ml-10 xl:mr-[-120px]">
            <Link
              href="/download"
              className="flex items-center justify-center rounded-[10px] flex-shrink-0 bg-[#042F87] hover:bg-[#031f5c] transition-colors px-3 py-2 text-sm sm:px-5 sm:py-2 sm:text-sm xl:px-6 xl:py-2.5"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, lineHeight: "24px", color: "#E2E0E5", whiteSpace: "nowrap", textDecoration: "none" }}
            >
              Download App
            </Link>
            <Link
              href="/contact"
              className="hidden md:flex items-center justify-center rounded-[10px] bg-[#FE6006] hover:bg-[#d94f00] transition-colors px-6 py-2.5"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "14px", lineHeight: "24px", color: "#E2E0E5", whiteSpace: "nowrap", textDecoration: "none" }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="xl:hidden border-t border-gray-100 px-4 py-4 flex flex-col gap-1"
            style={{ background: "rgba(255, 255, 255, 0.97)", backdropFilter: "blur(8px)" }}
          >
            <Link href="/" onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between px-3 py-3 rounded-lg text-[#343654] hover:bg-gray-50 hover:text-[#042F87] transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px", textDecoration: "none" }}
            >
              Home
            </Link>

            {/* Courses */}
            <div>
              <button
                onClick={() => setMobileCoursesOpen((o) => !o)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-[#343654] hover:bg-gray-50 hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
              >
                COURSES <ChevronDown rotated={mobileCoursesOpen} />
              </button>
              {mobileCoursesOpen && <SimpleAccordion items={courseItems} onClose={() => setMenuOpen(false)} />}
            </div>

            {/* Free Study Resources */}
            <div>
              <button
                onClick={() => setMobileResourcesOpen((o) => !o)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-[#343654] hover:bg-gray-50 hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
              >
                FREE STUDY RESOURCES <ChevronDown rotated={mobileResourcesOpen} />
              </button>
              {mobileResourcesOpen && <ResourcesAccordion onClose={() => setMenuOpen(false)} />}
            </div>

            <Link href="/blog" onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between px-3 py-3 rounded-lg text-[#343654] hover:bg-gray-50 hover:text-[#042F87] transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px", textDecoration: "none" }}
            >
              BLOG
            </Link>

            {/* More */}
            <div>
              <button
                onClick={() => setMobileMoreOpen((o) => !o)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-[#343654] hover:bg-gray-50 hover:text-[#042F87] transition-colors bg-transparent border-none cursor-pointer"
                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "16px", lineHeight: "24px" }}
              >
                MORE <ChevronDown rotated={mobileMoreOpen} />
              </button>
              {mobileMoreOpen && <SimpleAccordion items={moreItems} onClose={() => setMenuOpen(false)} />}
            </div>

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
      <div className="h-[64px] lg:h-[68px] xl:h-[72px]" />
    </>
  );
}