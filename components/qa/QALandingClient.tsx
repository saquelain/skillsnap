"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getQASubjects } from "@/lib/api";
import { useEffect } from "react";

const CLASS_LEVELS = ["6", "7", "8", "9", "10", "11", "12"];
const EXAMS = [{ label: "School Exams (CBSE)", value: "CBSE" }];

export default function QALandingClient() {
  const router = useRouter();

  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loadingSubjects, setLoadingSubjects] = useState(false);

  useEffect(() => {
    if (!selectedGrade) return;
    setSelectedExam(null);
    setSubjects([]);
  }, [selectedGrade]);

  useEffect(() => {
    if (!selectedGrade || !selectedExam) return;

    setLoadingSubjects(true);
    getQASubjects(selectedGrade)
      .then(setSubjects)
      .catch(console.error)
      .finally(() => setLoadingSubjects(false));
  }, [selectedGrade, selectedExam]);

  const handleSubjectClick = (subject: any) => {
    const params = new URLSearchParams({
      grade: selectedGrade!,
      exam: selectedExam!,
      subject: subject._id,
    });
    router.push(`/question-answer/chapters?${params.toString()}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">

      {/* Grade selector */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <p className="text-center text-lg font-semibold text-gray-800">
          Select your Grade and Target Exam to begin learning
        </p>

        <div>
          <p className="text-[#1A3A8F] font-semibold mb-3">Select Grade</p>
          <div className="flex flex-wrap gap-3">
            {CLASS_LEVELS.map((cls) => (
              <button
                key={cls}
                onClick={() => setSelectedGrade(cls)}
                className={`px-5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  selectedGrade === cls
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-700 border-gray-200 hover:border-blue-400"
                }`}
              >
                Grade {cls}
              </button>
            ))}
          </div>
        </div>

        {/* Exam selector */}
        {selectedGrade && (
          <div>
            <p className="text-[#1A3A8F] font-semibold mb-3">Select Target Exam</p>
            <div className="flex flex-wrap gap-3">
              {EXAMS.map((exam) => (
                <button
                  key={exam.value}
                  onClick={() => setSelectedExam(exam.value)}
                  className={`px-5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    selectedExam === exam.value
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-blue-400"
                  }`}
                >
                  {exam.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subjects */}
      {selectedGrade && selectedExam && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Subjects</h2>

          {loadingSubjects ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : subjects.length === 0 ? (
            <p className="text-gray-500 text-sm">No subjects available for this grade.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {subjects.map((subject) => (
                <button
                  key={subject._id}
                  onClick={() => handleSubjectClick(subject)}
                  className="bg-[#EAF0FB] hover:bg-[#d6e4f7] transition-colors rounded-2xl p-5 flex flex-col items-center gap-3 cursor-pointer"
                >
                  {subject.icon && (
                    <span className="text-4xl">{subject.icon}</span>
                  )}
                  <span className="font-bold text-gray-800 text-sm text-center">
                    {subject.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}