"use client";

import { useState } from "react";

const OPTION_LABELS = ["a", "b", "c", "d"];

interface QAQuestionClientProps {
  question: {
    questionText: string;
    options?: string[];
    correctAnswer?: number;
    explanation?: string;
    difficulty: string;
    questionType?: 'mcq' | 'descriptive';
    subject?: { name: string };
    chapter?: { name: string };
    classLevel: string;
  };
}

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  hard: "bg-red-100 text-red-700",
};

export default function QAQuestionClient({ question }: QAQuestionClientProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return; // lock after first answer
    setSelected(index);
  };

  const getOptionStyle = (index: number) => {
    if (selected === null) {
      return "border-gray-200 bg-white text-gray-700 hover:border-blue-300 cursor-pointer";
    }
    if (index === question.correctAnswer) {
      return "border-green-500 bg-green-50 text-green-800";
    }
    if (index === selected && selected !== question.correctAnswer) {
      return "border-red-400 bg-red-50 text-red-700";
    }
    return "border-gray-100 bg-gray-50 text-gray-400";
  };

  const getLabelStyle = (index: number) => {
    if (selected === null) {
      return "bg-gray-100 text-gray-600";
    }
    if (index === question.correctAnswer) {
      return "bg-green-500 text-white";
    }
    if (index === selected && selected !== question.correctAnswer) {
      return "bg-red-400 text-white";
    }
    return "bg-gray-100 text-gray-400";
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">

      {/* Meta */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[question.difficulty] || DIFFICULTY_COLORS.easy}`}>
          {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
        </span>
        {question.subject?.name && (
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-blue-100 text-blue-700">
            {question.subject.name}
          </span>
        )}
        {question.chapter?.name && (
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-slate-100 text-slate-600">
            {question.chapter.name}
          </span>
        )}
        {question.questionType === "descriptive" && (
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-purple-100 text-purple-700">
            Descriptive
          </span>
        )}
      </div>

      {/* Question */}
      <div className="flex items-baseline gap-2">
        <span className="text-md font-bold text-gray-500 flex-shrink-0">Q.</span>
        <h1 className="text-gray-800 font-medium leading-relaxed text-base">
          {question.questionText}
        </h1>
      </div>

      {/* MCQ Options */}
      {question.questionType !== "descriptive" && question.options && (
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={selected !== null}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${getOptionStyle(index)}`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${getLabelStyle(index)}`}>
                {OPTION_LABELS[index]}
              </span>
              <span className="text-sm">{option}</span>
            </button>
          ))}
        </div>
      )}

      {/* MCQ Answer reveal */}
      {question.questionType !== "descriptive" && selected !== null && question.correctAnswer !== undefined && (
        <div className="pt-2 border-t border-gray-100 space-y-2">
          <p className="text-sm font-semibold text-gray-700">
            Answer is{" "}
            <span className="text-green-600 uppercase">
              {OPTION_LABELS[question.correctAnswer]}.
            </span>{" "}
            <span className="text-gray-600 font-normal">
              {question.options?.[question.correctAnswer]}
            </span>
          </p>
          {question.explanation && (
            <p className="text-sm text-gray-500 leading-relaxed">
              <span className="font-medium text-gray-700">Explanation: </span>
              {question.explanation}
            </p>
          )}
        </div>
      )}

      {/* Descriptive — hidden answer with See Answer button */}
      {question.questionType === "descriptive" && question.explanation && (
        <div className="pt-2 border-t border-gray-100">
          {!showAnswer ? (
            <button
              onClick={() => setShowAnswer(true)}
              className="w-full py-2.5 rounded-xl border border-[#1A3A8F] text-[#1A3A8F] text-sm font-semibold hover:bg-[#EEF3FF] transition-colors"
            >
              See Answer
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Answer</p>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}