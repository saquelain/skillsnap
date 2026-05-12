import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { getQAQuestions, getQAChapters, getQASubjects } from "@/lib/api";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Questions | SkillSnap Learning",
  description: "Practice MCQ questions chapter-wise for CBSE.",
  alternates: {
    canonical: "https://www.skillsnaplearning.com/question-answer/questions",
  },
};

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  hard: "bg-red-100 text-red-700",
};

export default async function QAQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{
    grade?: string;
    exam?: string;
    subject?: string;
    chapter?: string;
    page?: string;
  }>;
}) {
  const { grade, exam, subject, chapter, page } = await searchParams;

  if (!grade || !exam || !subject || !chapter) notFound();

  const currentPage = parseInt(page || "1");

  let questions: any[] = [];
  let pagination: any = {};
  let chapterName = "";
  let subjectName = "";

  try {
    const [questionsData, chaptersData, subjectsData] = await Promise.all([
      // @ts-ignore
      getQAQuestions({ subjectId: subject, classLevel: grade, chapterId: chapter, page: currentPage }),
      getQAChapters(subject, grade),
      getQASubjects(grade),
    ]);

    questions = questionsData.questions;
    pagination = questionsData.pagination;

    const chapterObj = chaptersData.find((c: any) => c._id === chapter);
    chapterName = chapterObj?.name || "Chapter";

    const subjectObj = subjectsData.find((s: any) => s._id === subject);
    subjectName = subjectObj?.name || "Subject";
  } catch {
    notFound();
  }

  const baseParams = { grade, exam, subject, chapter };

  const prevParams = new URLSearchParams({ ...baseParams, page: String(currentPage - 1) });
  const nextParams = new URLSearchParams({ ...baseParams, page: String(currentPage + 1) });
  const backParams = new URLSearchParams({ grade, exam, subject });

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
                  "item": `https://www.skillsnaplearning.com/question-answer/chapters?grade=${grade}&exam=${exam}&subject=${subject}`
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": chapterName,
                  "item": `https://www.skillsnaplearning.com/question-answer/questions?grade=${grade}&exam=${exam}&subject=${subject}&chapter=${chapter}`
                }
              ]
            }
          ])
        }}
      />

      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 flex-wrap">
          <Link href="/question-answer" className="hover:text-[#1A3A8F]">Home</Link>
          <ChevronRight size={11} />
          <Link href={`/question-answer/chapters?${backParams.toString()}`} className="hover:text-[#1A3A8F]">
            {subjectName}
          </Link>
          <ChevronRight size={11} />
          <span className="text-gray-600">{chapterName}</span>
        </nav>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">{chapterName}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {pagination.total || 0} question{pagination.total !== 1 ? "s" : ""} · Class {grade} · {exam}
          </p>
        </div>

        {/* Questions List */}
        {questions.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            No questions available yet for this chapter.
          </div>
        ) : (
          <div className="space-y-3">
            {questions.map((question: any, index: number) => {
              const questionNumber = (currentPage - 1) * 10 + index + 1;

              return (
                <Link
                  key={question._id}
                  href={`/question-answer/${question.slug}`}
                  className="flex items-start gap-4 bg-white rounded-xl border border-gray-100 px-5 py-4 hover:border-blue-300 hover:shadow-sm transition-all group"
                >
                  <span className="text-gray-500 text-sm font-medium flex-shrink-0 mt-0.5">
                    Q{questionNumber}.
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm font-medium line-clamp-2">
                      {question.questionText}
                    </p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[question.difficulty] || DIFFICULTY_COLORS.easy}`}>
                        {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                      </span>
                      {question.questionType === "descriptive" && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-purple-100 text-purple-700">
                          Descriptive
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[#1A3A8F] text-sm font-medium flex-shrink-0 group-hover:underline mt-0.5">
                    view <ChevronRight size={14} className="inline" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            {currentPage > 1 && (
              <Link
                href={`/question-answer/questions?${prevParams.toString()}`}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-blue-400 transition-colors"
              >
                ← Previous
              </Link>
            )}
            <span className="text-sm text-gray-500">
              Page {currentPage} of {pagination.totalPages}
            </span>
            {currentPage < pagination.totalPages && (
              <Link
                href={`/question-answer/questions?${nextParams.toString()}`}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-blue-400 transition-colors"
              >
                Next →
              </Link>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}