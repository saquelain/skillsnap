"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  BookOpen,
  FlaskConical,
  Globe,
  Calculator,
  FileText,
  ClipboardList,
  ScrollText,
  BookMarked,
  MessageSquare,
  AlignLeft,
  PenTool,
  Mic,
  Menu,
  X,
  Phone,
  Sparkles,
  Atom,
  TestTube2,
  Leaf,
} from "lucide-react";

// ── Data ────────────────────────────────────────────────────────────────────

const classes = [
  { label: "Class 6",  slug: "class-6"  },
  { label: "Class 7",  slug: "class-7"  },
  { label: "Class 8",  slug: "class-8"  },
  { label: "Class 9",  slug: "class-9"  },
  { label: "Class 10", slug: "class-10" },
];

const cbseTypes = [
  { label: "Notes",           slug: "notes",           icon: BookMarked    },
  { label: "Assignments",     slug: "assignments",     icon: ClipboardList },
  { label: "Sample Papers",   slug: "sample-papers",   icon: ScrollText    },
  { label: "Previous Papers", slug: "previous-papers", icon: FileText      },
];

const subjects = [
  { label: "Maths",          slug: "maths",          icon: Calculator   },
  { label: "Science",        slug: "science",        icon: FlaskConical },
  { label: "Social Science", slug: "social-science", icon: Globe        },
  { label: "English",        slug: "english",        icon: BookOpen     },
];

const academicsSubjects = [
  { label: "Physics",   slug: "physics",   icon: Atom },
  { label: "Chemistry", slug: "chemistry", icon: TestTube2 },
  { label: "Biology",   slug: "biology",   icon: Leaf },
  { label: "Maths",     slug: "maths",     icon: Calculator   },
];

const englishCategories = [
  { label: "Essay",   slug: "essay",   icon: AlignLeft },
  { label: "Speech",  slug: "speech",  icon: Mic       },
  { label: "Grammar", slug: "grammar", icon: PenTool   },
  { label: "Vocabulary", slug: "vocabulary", icon: FileText },
  { label: "Quotes", slug: "quotes", icon: MessageSquare },
];

const grammarTopics = [
  { label: "Tense",         slug: "tense"         },
  { label: "Present Tense", slug: "present-tense" },
  { label: "Past Tense",    slug: "past-tense"    },
  { label: "Future Tense",  slug: "future-tense"  },
];

type ThirdColItem = { label: string; slug: string; icon?: React.ElementType };

type ClassSection = {
  label: string;
  slug: string;
  icon: React.ElementType;
  thirdCol: ThirdColItem[];
  thirdPrefix: (cls: string, item: string) => string;
};

const classSections: ClassSection[] = [
  { label: "CBSE Board",      slug: "cbse-board",      icon: BookOpen,     thirdCol: cbseTypes, thirdPrefix: (c, i) => `/cbse-board/${c}-${i}`      },
  { label: "NCERT Solutions", slug: "ncert-solutions", icon: BookMarked,   thirdCol: subjects,  thirdPrefix: (c, i) => `/ncert-solutions/${c}-${i}`  },
  { label: "Academics", slug: "academics", icon: BookMarked,   thirdCol: academicsSubjects,  thirdPrefix: (c, i) => `/${c}-${i}`  },
  { label: "MCQs",            slug: "mcqs",            icon: ClipboardList, thirdCol: subjects,  thirdPrefix: (c, i) => `/mcqs/${c}-${i}`             },
  { label: "Worksheets",      slug: "worksheet",       icon: ScrollText,   thirdCol: subjects,  thirdPrefix: (c, i) => `/worksheet/${c}-${i}`        },
];

const courseItems = [
  { label: "CBSE Class 6",  href: "/courses/cbse-class-6",  icon: BookOpen       },
  { label: "CBSE Class 7",  href: "/courses/cbse-class-7",  icon: BookOpen       },
  { label: "CBSE Class 8",  href: "/courses/cbse-class-8",  icon: BookOpen       },
  { label: "CBSE Class 9",  href: "/courses/cbse-class-9",  icon: BookOpen       },
  { label: "CBSE Class 10", href: "/courses/cbse-class-10", icon: BookOpen       },
  { label: "Coding Course", href: "/coding",           icon: MessageSquare  },
];

const moreItems = [
  { label: "About Us",       href: "/about"      },
  { label: "FAQ's",          href: "/faqs"       },
  { label: "Our Culture",    href: "/our-culture" },
  { label: "Careers",        href: "/careers"    },
  { label: "Student Corner", href: "/students"   },
  { label: "Parent Corner",  href: "/parents"    },
];

// ── Design tokens ───────────────────────────────────────────────────────────

const BLUE       = "#1A3A8F";
const BLUE_LIGHT = "#EEF3FF";
const TEXT       = "#1C2333";
const MUTED      = "#6B7280";
const BORDER     = "#E8ECF4";

// ── Shared atoms ─────────────────────────────────────────────────────────────

/** A row in column 1 or 2 that highlights on hover and shows chevron */
function ColItem({
  label,
  Icon,
  active,
  onHover,
  href,
}: {
  label: string;
  Icon?: React.ElementType;
  active: boolean;
  onHover: () => void;
  href?: string;
}) {
  const style: React.CSSProperties = active
    ? { background: BLUE_LIGHT, color: BLUE }
    : { color: TEXT };

  const className =
    "w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors duration-100 cursor-pointer";

  const inner = (
    <>
      <span className="flex items-center gap-2.5">
        {Icon && (
          <Icon size={13} style={{ color: active ? BLUE : MUTED }} className="flex-shrink-0" />
        )}
        {label}
      </span>
      <ChevronRight size={11} style={{ color: active ? BLUE : MUTED, opacity: 0.6 }} />
    </>
  );

  if (href) {
    return (
      <Link href={href} onMouseEnter={onHover} className={className} style={{ ...style, textDecoration: "none" }}>
        {inner}
      </Link>
    );
  }

  return (
    <button onMouseEnter={onHover} className={`${className} border-none bg-transparent`} style={style}>
      {inner}
    </button>
  );
}

/** A leaf link in column 3 */
function LeafLink({ label, href, Icon, onClose }: { label: string; href: string; Icon?: React.ElementType; onClose: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
      style={{ color: TEXT, textDecoration: "none" }}
    >
      {Icon && <Icon size={13} style={{ color: MUTED }} className="flex-shrink-0" />}
      {label}
    </Link>
  );
}

const ColDivider = () => (
  <div style={{ width: 1, background: BORDER, alignSelf: "stretch", flexShrink: 0 }} />
);

// ── Resources 3-column panel ────────────────────────────────────────────────

function ResourcesPanel({ onClose }: { onClose: () => void }) {
  const [sectionIdx, setSectionIdx] = useState(0);
  const [classIdx, setClassIdx]     = useState(0);
  const [engIdx, setEngIdx]         = useState(0);

  const isEnglish  = sectionIdx === classSections.length;
  const isFunFacts = sectionIdx === classSections.length + 1;
  const isAcademics  = classSections[sectionIdx]?.slug === "academics";
  const activeSection = isFunFacts ? null : classSections[sectionIdx];
  const activeClass   = classes[classIdx];

  return (
    <div
      className="flex"
      style={{
        background: "white",
        borderRadius: 14,
        border: `1px solid ${BORDER}`,
        boxShadow: "0 16px 48px rgba(0,0,0,0.11), 0 4px 16px rgba(11,31,75,0.07)",
        overflow: "hidden",
        minHeight: 280,
      }}
    >
      {/* Col 1: Section */}
      <div style={{ width: 190, padding: "10px 6px", flexShrink: 0 }}>
        <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
          Section
        </p>
        {classSections.map((s, i) => (
          <ColItem
            key={s.slug}
            label={s.label}
            Icon={s.icon}
            active={!isEnglish && sectionIdx === i}
            onHover={() => { setSectionIdx(i); setClassIdx(0); }}
            href={s.slug === "academics" ? undefined : `/${s.slug}`}
          />
        ))}
        <ColItem
          label="English"
          Icon={BookOpen}
          active={isEnglish}
          onHover={() => { setSectionIdx(classSections.length); setEngIdx(0); }}
          href="/english"
        />
        <ColItem
          label="Fun & Facts"
          Icon={Sparkles}
          active={isFunFacts}
          onHover={() => { setSectionIdx(classSections.length + 1); }}
          href="/fun-facts"
        />
      </div>
      {!isFunFacts && (
        <>

        <ColDivider />

        {/* Col 2 */}
        <div style={{ width: 170, padding: "10px 6px", flexShrink: 0 }}>
          {isAcademics ? (
            <>
              <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                Subject
              </p>
              {academicsSubjects.map((subj) => (
                <LeafLink
                  key={subj.slug}
                  label={subj.label}
                  href={`/${subj.slug}`}
                  Icon={subj.icon}
                  onClose={onClose}
                />
              ))}
            </>
          ) : !isEnglish ? (
            <>
              <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                Class
              </p>
              {classes.map((cls, i) => (
                <ColItem
                  key={cls.slug}
                  label={cls.label}
                  active={classIdx === i}
                  onHover={() => setClassIdx(i)}
                  href={activeSection ? `/${activeSection.slug}/${cls.slug}` : "#"}
                />
              ))}
            </>
          ) : (
            <>
              <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                Category
              </p>
              {englishCategories.map((cat, i) => (
                <ColItem
                  key={cat.slug}
                  label={cat.label}
                  Icon={cat.icon}
                  active={engIdx === i}
                  onHover={() => setEngIdx(i)}
                  href={`/english/${cat.slug}`}
                />
              ))}
            </>
          )}
        </div>

        {/* only show col 3 divider + col 3 when NOT academics */}
        {!isAcademics && (
          <>
            <ColDivider />

            {/* Col 3 */}
            <div style={{ width: 185, padding: "10px 6px", flexShrink: 0 }}>
              {!isEnglish && activeSection ? (
                <>
                  <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                    Type
                  </p>
                  {activeSection.thirdCol.map((item) => (
                    <LeafLink
                      key={item.slug}
                      label={item.label}
                      href={activeSection.thirdPrefix(activeClass.slug, item.slug)}
                      Icon={item.icon}
                      onClose={onClose}
                    />
                  ))}
                </>
              ) : isEnglish && engIdx === 2 ? (
                <>
                  <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                    Grammar Topics
                  </p>
                  {grammarTopics.map((t) => (
                    <LeafLink
                      key={t.slug}
                      label={t.label}
                      href={`/english/grammar/${t.slug}`}
                      onClose={onClose}
                    />
                  ))}
                </>
              ) : isEnglish ? (
                <>
                  <p className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.7px]" style={{ color: MUTED }}>
                    Resources
                  </p>
                  <LeafLink
                    label={`View All ${englishCategories[engIdx]?.label}`}
                    href={`/english/${englishCategories[engIdx]?.slug}`}
                    Icon={englishCategories[engIdx]?.icon}
                    onClose={onClose}
                  />
                </>
              ) : null}
            </div>
          </>
        )}

        </>
      )}
    </div>
  );
}

// ── Simple panel ────────────────────────────────────────────────────────────

function SimplePanel({ items, onClose }: { items: { label: string; href: string; icon?: React.ElementType }[]; onClose: () => void }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 14,
        border: `1px solid ${BORDER}`,
        boxShadow: "0 16px 48px rgba(0,0,0,0.11), 0 4px 16px rgba(11,31,75,0.07)",
        padding: "8px",
        width: 210,
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
            style={{ color: TEXT, textDecoration: "none" }}
          >
            {Icon && <Icon size={13} style={{ color: MUTED }} />}
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

// ── Desktop hover wrapper ───────────────────────────────────────────────────

function DesktopDropdown({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => { if (timerRef.current) clearTimeout(timerRef.current); setOpen(true); };
  const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 130); };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        className="flex items-center gap-1 px-3 py-2 rounded-lg text-[14px] font-medium transition-colors bg-transparent border-none cursor-pointer hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
        style={{ color: open ? BLUE : TEXT, background: open ? BLUE_LIGHT : "transparent", fontFamily: "inherit" }}
      >
        {label}
        <ChevronDown
          size={14}
          style={{ color: MUTED, transition: "transform 0.2s" }}
          className={open ? "rotate-180" : ""}
        />
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+8px)] left-0 z-50"
          style={{ animation: "ssNavIn 0.14s ease" }}
        >
          {children}
        </div>
      )}

      <style>{`
        @keyframes ssNavIn {
          from { opacity: 0; transform: translateY(-5px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}

// ── Mobile accordion ────────────────────────────────────────────────────────

function MobileAccordion({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold bg-transparent border-none cursor-pointer hover:bg-[#F5F5F7]"
        style={{ color: TEXT, fontFamily: "inherit" }}
      >
        {label}
        <ChevronDown size={16} style={{ color: MUTED, transition: "transform 0.2s" }} className={open ? "rotate-180" : ""} />
      </button>
      {open && <div className="pl-3 pb-2 flex flex-col gap-0.5">{children}</div>}
    </div>
  );
}

// ── Main Navbar ─────────────────────────────────────────────────────────────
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

export default function Navbar({ activePage, showEnrollButton, showMobileMenu, customCta, ctaText, ctaHref }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-white"
        style={{ borderBottom: `1px solid ${BORDER}`, boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 2px 16px rgba(11,31,75,0.05)" }}
      >
        <div
          className="flex items-center h-[64px] px-5 xl:px-10 gap-1"
          style={{ maxWidth: 1280, margin: "0 auto" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0 mr-6" style={{ textDecoration: "none" }}>
            <img src="/skillsnap-logo.svg" alt="SkillSnap Learning" className="h-9 w-auto object-contain" />
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-0.5 flex-1">
            <Link
              href="/"
              className="px-3 py-2 rounded-lg text-[14px] font-medium transition-colors hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
              style={{ color: TEXT, textDecoration: "none" }}
            >
              Home
            </Link>

            <DesktopDropdown label="Explore Programs">
              <SimplePanel items={courseItems} onClose={() => {}} />
            </DesktopDropdown>

            <DesktopDropdown label="Study Material">
              <ResourcesPanel onClose={() => {}} />
            </DesktopDropdown>

            <Link
              href="/blog"
              className="px-3 py-2 rounded-lg text-[14px] font-medium transition-colors hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
              style={{ color: TEXT, textDecoration: "none" }}
            >
              Blog
            </Link>

            <Link
              href="/question-answer"
              className="px-3 py-2 rounded-lg text-[14px] font-medium transition-colors hover:bg-[#F0F4FF] hover:text-[#1A3A8F] whitespace-nowrap"
              style={{ color: TEXT, textDecoration: "none" }}
            >
              Q&amp;A Practice
            </Link>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-2.5 ml-auto flex-shrink-0">
            <Link
              href="/contact"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13.5px] font-bold text-white transition-all hover:-translate-y-px active:translate-y-0"
              style={{
                background: BLUE,
                boxShadow: `0 2px 10px rgba(26,58,143,0.30)`,
                textDecoration: "none",
              }}
            >
              <Phone size={14} />
              Talk to Academic Mentor
            </Link>

            <Link
              href="/contact"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13.5px] font-semibold transition-all hover:bg-[#F0F4FF]"
              style={{ color: BLUE, border: `1.5px solid ${BLUE}`, textDecoration: "none" }}
            >
              Get Free Demo
            </Link>

            <button
              className="xl:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-colors hover:bg-[#F0F4FF]"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              style={{ color: TEXT, border: "none", background: "transparent", cursor: "pointer" }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        {menuOpen && (
          <div
            className="xl:hidden overflow-y-auto"
            style={{ background: "white", borderTop: `1px solid ${BORDER}`, maxHeight: "calc(100vh - 64px)" }}
          >
            <div className="px-3 py-4 flex flex-col gap-0.5 max-w-sm">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-[15px] font-semibold hover:bg-[#F5F5F7]"
                style={{ color: TEXT, textDecoration: "none" }}
              >
                Home
              </Link>

              <MobileAccordion label="Explore Programs">
                {courseItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] font-medium hover:bg-[#F0F4FF] hover:text-[#1A3A8F]"
                      style={{ color: MUTED, textDecoration: "none" }}
                    >
                      <Icon size={13} style={{ color: MUTED }} />
                      {item.label}
                    </Link>
                  );
                })}
              </MobileAccordion>

              <MobileAccordion label="Study Material">
                {classSections.map((s) => (
                  <MobileAccordion key={s.slug} label={s.label}>
                    {s.slug === "academics" ? (
                      academicsSubjects.map((subj) => (
                        <Link
                          key={subj.slug}
                          href={`/${subj.slug}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] hover:bg-[#F0F4FF]"
                          style={{ color: MUTED, textDecoration: "none" }}
                        >
                          <ChevronRight size={11} style={{ color: MUTED }} />
                          {subj.label}
                        </Link>
                      ))
                    ) : (
                      classes.map((cls) => (
                        <Link
                          key={cls.slug}
                          href={`/${s.slug}/${cls.slug}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] hover:bg-[#F0F4FF]"
                          style={{ color: MUTED, textDecoration: "none" }}
                        >
                          <ChevronRight size={11} style={{ color: MUTED }} />
                          {cls.label}
                        </Link>
                      ))
                    )}
                  </MobileAccordion>
                ))}
                <MobileAccordion label="English">
                  {englishCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/english/${cat.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] hover:bg-[#F0F4FF]"
                      style={{ color: MUTED, textDecoration: "none" }}
                    >
                      <ChevronRight size={11} style={{ color: MUTED }} />
                      {cat.label}
                    </Link>
                  ))}
                </MobileAccordion>
              </MobileAccordion>

              <Link
                href="/fun-facts"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-[15px] font-semibold hover:bg-[#F5F5F7]"
                style={{ color: TEXT, textDecoration: "none" }}
              >
                Fun & Facts
              </Link>

              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-[15px] font-semibold hover:bg-[#F5F5F7]"
                style={{ color: TEXT, textDecoration: "none" }}
              >
                Blog
              </Link>

              <Link
                href="/question-answer"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-[15px] font-semibold hover:bg-[#F5F5F7]"
                style={{ color: TEXT, textDecoration: "none" }}
              >
                Q&amp;A Practice
              </Link>

              <div className="mt-3 pt-3 flex flex-col gap-2.5" style={{ borderTop: `1px solid ${BORDER}` }}>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[15px] font-bold text-white"
                  style={{ background: BLUE, textDecoration: "none" }}
                >
                  <Phone size={15} />
                  Talk to Academic Mentor
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[15px] font-semibold"
                  style={{ color: BLUE, border: `1.5px solid ${BLUE}`, textDecoration: "none" }}
                >
                  Get Free Demo
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-[64px]" />
    </>
  );
}