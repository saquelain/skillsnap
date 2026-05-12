import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { getQAChapters, getQASubjects } from "@/lib/api";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Chapters | SkillSnap Learning",
  description: "Select a chapter to practice MCQ questions.",
  alternates: {
    canonical: "https://www.skillsnaplearning.com/question-answer/chapters",
  },
};

export default async function QAChaptersPage({
  searchParams,
}: {
  searchParams: Promise<{ grade?: string; exam?: string; subject?: string }>;
}) {
  const { grade, exam, subject } = await searchParams;

  if (!grade || !exam || !subject) notFound();

  let chapters: any[] = [];
  let subjectName = "";

  try {
    const [chaptersData, subjectsData] = await Promise.all([
      getQAChapters(subject, grade),
      getQASubjects(grade),
    ]);
    chapters = chaptersData;
    const subjectObj = subjectsData.find((s: any) => s._id === subject);
    subjectName = subjectObj?.name || "Subject";
  } catch {
    notFound();
  }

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
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "QAPage",
              "name": `${subjectName} Chapters — Class ${grade} | SkillSnap Learning`,
              "description": `Practice MCQ questions chapter-wise for CBSE Class ${grade} ${subjectName}.`,
              "url": `https://www.skillsnaplearning.com/question-answer/chapters?grade=${grade}&exam=${exam}&subject=${subject}`
            }
          ])
        }}
      />

      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">
            <span className="text-gray-800">CBSE </span>
            <span className="text-[#1A3A8F]">{subjectName}</span>
          </h1>
          <span className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 flex items-center gap-2">
            Class {grade} | {exam} | {subjectName}
            <ChevronRight size={14} />
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          {chapters.length} chapter{chapters.length !== 1 ? "s" : ""}
        </p>

        {/* Chapter List */}
        {chapters.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            No chapters available yet for this subject and grade.
          </div>
        ) : (
          <div className="space-y-3">
            {chapters.map((chapter: any, index: number) => {
              const params = new URLSearchParams({
                grade,
                exam,
                subject,
                chapter: chapter._id,
              });

              return (
                <Link
                  key={chapter._id}
                  href={`/question-answer/questions?${params.toString()}`}
                  className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 px-5 py-4 hover:border-blue-300 hover:shadow-sm transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF0FB] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1A3A8F] font-bold text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="font-medium text-gray-800 group-hover:text-[#1A3A8F] transition-colors flex-1">
                    {chapter.name}
                  </span>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-[#1A3A8F]" />
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}