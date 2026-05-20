import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { getQAQuestionBySlug, getQASubjects, getQAChapters } from "@/lib/api";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import QAQuestionClient from "@/components/qa/QAQuestionClient";
import QABannerCarousel from "@/components/qa/QABannerCarousel";
import QACTABanner from "@/components/qa/QACTABanner";
import QAQuizSection from "@/components/qa/QAQuizSection";
import TeamSection from "@/components/home/TeamSection";
import TeamSectionV1 from "@/components/home/TeamSectionV1";
import TeamSectionV2 from "@/components/home/TeamSectionV2";
import TeamSectionV3 from "@/components/home/TeamSectionV3";
import TeamSectionV4 from "@/components/home/TeamSectionV4";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { question } = await getQAQuestionBySlug(slug);
    return {
      title: `${question.questionText}`,
      description: `Practice this MCQ question on ${question.subject?.name} for Class ${question.classLevel}.`,
      alternates: {
        canonical: `https://www.skillsnaplearning.com/question-answer/${slug}`,
      },
    };
  } catch {
    return {};
  }
}

export default async function QAQuestionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let question: any = null;
  let similar: any[] = [];
  let otherSubjects: any[] = [];
  let otherChapters: any[] = [];
  let positionInChapter = 0;
  let totalInChapter = 0;
  let prevSlug: string | null = null;
  let nextSlug: string | null = null;
  
  try {

    const data = await getQAQuestionBySlug(slug);
    question = data.question;
    similar = data.similar;
    positionInChapter = data.positionInChapter;
    totalInChapter = data.totalInChapter;
    prevSlug = data.prevQuestion?.slug || null;
    nextSlug = data.nextQuestion?.slug || null;

    const subjectId = question.subject?._id || "";
    const chapterId = question.chapter?._id || "";

    const [allSubjects, allChapters] = await Promise.all([
      getQASubjects(question.classLevel),
      getQAChapters(subjectId, question.classLevel),
    ]);

    otherSubjects = allSubjects.filter((s: any) => s._id !== subjectId);
    otherChapters = allChapters.filter((c: any) => c._id !== chapterId).slice(0, 4);
  } catch {
    notFound();
  }

  const subjectName = question.subject?.name || "";
  const chapterName = question.chapter?.name || "";
  const subjectId = question.subject?._id || "";
  const chapterId = question.chapter?._id || "";

  const chapterListParams = new URLSearchParams({
    grade: question.classLevel,
    exam: question.exam || "CBSE",
    subject: subjectId,
    chapter: chapterId,
  });

  const backParams = new URLSearchParams({
    grade: question.classLevel,
    exam: question.exam || "CBSE",
    subject: subjectId,
  });

  return (
    <div className="bg-[#FAFBFD] min-h-screen font-sans">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.skillsnaplearning.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Question & Answer",
                  "item": "https://www.skillsnaplearning.com/question-answer"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": subjectName,
                  "item": `https://www.skillsnaplearning.com/question-answer/chapters?${backParams.toString()}`
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": chapterName,
                  "item": `https://www.skillsnaplearning.com/question-answer/questions?${chapterListParams.toString()}`
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "name": question.questionText.slice(0, 60),
                  "item": `https://www.skillsnaplearning.com/question-answer/${slug}`
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "QAPage",
              "mainEntity": {
                "@type": "Question",
                "name": question.questionText,
                "text": question.questionText,
                "answerCount": question.questionType === "descriptive"
                  ? (question.explanation ? 1 : 0)
                  : 1,
                "author": {
                  "@type": "Organization",
                  "name": "SkillSnap Learning",
                  "url": "https://www.skillsnaplearning.com"
                },
                "datePublished": question.createdAt
                  ? new Date(question.createdAt).toISOString().split("T")[0]
                  : "2024-01-01",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": question.questionType === "descriptive"
                    ? (question.explanation || "")
                    : (question.options?.[question.correctAnswer] || ""),
                  "author": {
                    "@type": "Organization",
                    "name": "SkillSnap Learning",
                    "url": "https://www.skillsnaplearning.com"
                  },
                  "datePublished": question.createdAt
                    ? new Date(question.createdAt).toISOString().split("T")[0]
                    : "2024-01-01",
                  "url": `https://www.skillsnaplearning.com/question-answer/${slug}`,
                  "upvoteCount": 0
                }
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": question.questionText,
              "description": `Practice this MCQ question on ${subjectName} for Class ${question.classLevel}.`,
              "url": `https://www.skillsnaplearning.com/question-answer/${slug}`,
              "publisher": {
                "@type": "Organization",
                "name": "SkillSnap Learning",
                "url": "https://www.skillsnaplearning.com"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "Quiz",
              "name": question.questionText,
              "educationalLevel": `Class ${question.classLevel}`,
              "about": {
                "@type": "Thing",
                "name": subjectName
              },
              "hasPart": {
                "@type": "Question",
                "name": question.questionText,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": question.options?.[question.correctAnswer] || ""
                }
              }
            }
          ])
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT - Main content */}
          <div className="flex-1 min-w-0 space-y-6">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap">
              <Link href="/question-answer" className="hover:text-[#1A3A8F]">Home</Link>
              <ChevronRight size={11} />
              <Link href={`/question-answer/chapters?${backParams.toString()}`} className="hover:text-[#1A3A8F]">
                {subjectName}
              </Link>
              <ChevronRight size={11} />
              <Link href={`/question-answer/questions?${chapterListParams.toString()}`} className="hover:text-[#1A3A8F]">
                {chapterName}
              </Link>
              <ChevronRight size={11} />
              <span className="text-gray-600">Practice</span>
            </nav>

            {/* Question position indicator */}
            {totalInChapter > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  Question <span className="font-semibold text-gray-700">{positionInChapter}</span> of{" "}
                  <span className="font-semibold text-gray-700">{totalInChapter}</span> in{" "}
                  <span className="font-semibold text-[#1A3A8F]">{chapterName}</span>
                </span>
                {/* Progress bar */}
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-32">
                  <div
                    className="h-full bg-[#1A3A8F] rounded-full transition-all"
                    style={{ width: `${(positionInChapter / totalInChapter) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Banner Carousel */}
            <QABannerCarousel />

            {/* Question + Options */}
            <QAQuestionClient question={question} />

            {/* Prev / Next navigation */}
            <div className="flex items-center justify-between gap-4">
              {prevSlug ? (
                <Link
                  href={`/question-answer/${prevSlug}`}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-[#1A3A8F] hover:text-[#1A3A8F] transition-colors"
                >
                  <ChevronRight size={16} className="rotate-180" /> Previous
                </Link>
              ) : (
                <div />
              )}

              <Link
                href={`/question-answer/questions?${chapterListParams.toString()}`}
                className="text-xs text-gray-400 hover:text-[#1A3A8F] transition-colors"
              >
                Back to list
              </Link>

              {nextSlug ? (
                <Link
                  href={`/question-answer/${nextSlug}`}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-[#1A3A8F] hover:text-[#1A3A8F] transition-colors"
                >
                  Next <ChevronRight size={16} />
                </Link>
              ) : (
                <div />
              )}
            </div>

            {/* CTA Banner */}
            <QACTABanner />

            {/* Similar Questions */}
            {similar.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="font-bold text-gray-800 text-base mb-4">Similar Questions</h2>
                <div className="space-y-3">
                  {similar.map((q: any, index: number) => (
                    <Link
                      key={q._id}
                      href={`/question-answer/${q.slug}`}
                      className="flex items-start gap-3 p-3 rounded-xl border border-gray-100 hover:border-blue-300 hover:shadow-sm transition-all group"
                    >
                      <span className="text-gray-500 text-sm flex-shrink-0 mt-0.5">
                        Q{index + 1}.
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 line-clamp-2">{q.questionText}</p>
                        <span className={`inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full font-medium ${
                          q.difficulty === "easy" ? "bg-green-100 text-green-700" :
                          q.difficulty === "medium" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}
                        </span>
                      </div>
                      <span className="text-[#1A3A8F] text-sm font-medium flex-shrink-0 group-hover:underline mt-0.5">
                        view <ChevronRight size={14} className="inline" />
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/question-answer/questions?${chapterListParams.toString()}`}
                  className="flex items-center justify-center gap-1 mt-4 text-sm font-semibold text-[#1A3A8F] hover:underline"
                >
                  View more <ChevronRight size={14} />
                </Link>
              </div>
            )}

            {/* Quiz Section */}
            <QAQuizSection
              chapterId={chapterId}
              chapterName={chapterName}
              subjectId={subjectId}
              classLevel={question.classLevel}
            />

            {/* Faculty Section */}
            <TeamSectionV1 />
          </div>

          {/* RIGHT - Sidebar */}
          <aside className="lg:w-72 flex-shrink-0 space-y-4 sticky top-6">

            {/* Other chapters */}
            {otherChapters.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 text-sm mb-4">
                  More from {subjectName}
                </h3>
                <div className="space-y-2">
                  {otherChapters.map((c: any) => {
                    const params = new URLSearchParams({
                      grade: question.classLevel,
                      exam: question.exam || "CBSE",
                      subject: subjectId,
                      chapter: c._id,
                    });
                    return (
                      <Link
                        key={c._id}
                        href={`/question-answer/questions?${params.toString()}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#EAF0FB] transition-colors group"
                      >
                        <span className="text-sm font-medium text-gray-700 group-hover:text-[#1A3A8F] flex-1">
                          {c.name}
                        </span>
                        <ChevronRight size={14} className="text-gray-300 group-hover:text-[#1A3A8F] flex-shrink-0" />
                      </Link>
                    );
                  })}
                </div>
                <Link
                  href={`/question-answer/chapters?${backParams.toString()}`}
                  className="flex items-center justify-center gap-1 mt-3 text-xs font-semibold text-[#1A3A8F] hover:underline"
                >
                  View all chapters <ChevronRight size={12} />
                </Link>
              </div>
            )}

            {/* Other subjects */}
            {otherSubjects.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 text-sm mb-4">
                  Other Subjects — Class {question.classLevel}
                </h3>
                <div className="space-y-2">
                  {otherSubjects.map((s: any) => {
                    const params = new URLSearchParams({
                      grade: question.classLevel,
                      exam: question.exam || "CBSE",
                      subject: s._id,
                    });
                    return (
                      <Link
                        key={s._id}
                        href={`/question-answer/chapters?${params.toString()}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#EAF0FB] transition-colors group"
                      >
                        {s.icon && (
                          <span className="text-2xl flex-shrink-0">{s.icon}</span>
                        )}
                        <span className="text-sm font-medium text-gray-700 group-hover:text-[#1A3A8F]">
                          {s.name}
                        </span>
                        <ChevronRight size={14} className="ml-auto text-gray-300 group-hover:text-[#1A3A8F]" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

          </aside>

        </div>
      </div>

      <Footer />
    </div>
  );
}