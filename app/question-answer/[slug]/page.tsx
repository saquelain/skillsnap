import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { getQAQuestionBySlug } from "@/lib/api";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import QAQuestionClient from "@/components/qa/QAQuestionClient";
import QABannerCarousel from "@/components/qa/QABannerCarousel";
import QACTABanner from "@/components/qa/QACTABanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { question } = await getQAQuestionBySlug(slug);
    return {
      title: `${question.questionText.slice(0, 60)} | SkillSnap`,
      description: `Practice this MCQ question on ${question.subject?.name} for Class ${question.classLevel}.`,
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

  try {
    const data = await getQAQuestionBySlug(slug);
    question = data.question;
    similar = data.similar;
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

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">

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

        {/* Banner Carousel */}
        <QABannerCarousel />

        {/* Question + Options (client component for interactivity) */}
        <QAQuestionClient question={question} />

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

            {/* View more → goes back to questions list */}
            <Link
              href={`/question-answer/questions?${chapterListParams.toString()}`}
              className="flex items-center justify-center gap-1 mt-4 text-sm font-semibold text-[#1A3A8F] hover:underline"
            >
              View more <ChevronRight size={14} />
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}