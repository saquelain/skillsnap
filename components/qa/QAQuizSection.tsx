"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getQuizQuestions, submitQuizScore, getQuizLeaderboard, checkQuizIP } from "@/lib/api";
import { Trophy, Clock, ChevronLeft, ChevronRight, X } from "lucide-react";

const QUIZ_DURATION = 5 * 60; // 5 minutes in seconds
const OPTION_LABELS = ["A", "B", "C", "D"];

interface QuizQuestion {
  _id: string;
  questionText: string;
  options: string[];
  correctAnswer: number;
  difficulty: string;
}

interface LeaderboardEntry {
  _id: string;
  name: string;
  score: number;
  total: number;
  timeTaken: number;
}

interface QAQuizSectionProps {
  chapterId: string;
  chapterName: string;
  subjectId: string;
  classLevel: string;
}

type QuizState = "idle" | "active" | "name_input" | "result" | "submitted";

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const getStorageKey = (chapterId: string) => `quiz_${chapterId}`;

export default function QAQuizSection({ chapterId, chapterName, subjectId, classLevel }: QAQuizSectionProps) {
  const [quizState, setQuizState] = useState<QuizState>("idle");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number; saved: boolean; improved: boolean } | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [savedName, setSavedName] = useState<string | null>(null);

  // Load leaderboard
  const loadLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    try {
      const data = await getQuizLeaderboard(chapterId);
      setLeaderboard(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLeaderboardLoading(false);
    }
  }, [chapterId]);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  // Check localStorage for in-progress quiz on mount
  useEffect(() => {
    const stored = localStorage.getItem(getStorageKey(chapterId));
    if (!stored) return;

    try {
      const { startTime, questions: storedQuestions, answers: storedAnswers } = JSON.parse(stored);
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const remaining = QUIZ_DURATION - elapsed;

      if (remaining > 0 && storedQuestions?.length > 0) {
        setQuestions(storedQuestions);
        setAnswers(storedAnswers || {});
        setTimeLeft(remaining);
        setQuizState("active");
      } else if (storedQuestions?.length > 0) {
        // Time ran out while away
        setQuestions(storedQuestions);
        setAnswers(storedAnswers || {});
        setTimeLeft(0);
        setQuizState("name_input");
      }
    } catch {
      localStorage.removeItem(getStorageKey(chapterId));
    }
  }, [chapterId]);

  // Timer
  useEffect(() => {
    if (quizState !== "active") {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setQuizState("name_input");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizState]);

  const startQuiz = async () => {
    setLoading(true);
    try {
      const qs = await getQuizQuestions(chapterId, 8);
      if (!qs || qs.length === 0) {
        alert("Not enough questions available for this chapter yet.");
        return;
      }

      const startTime = Date.now();
      localStorage.setItem(getStorageKey(chapterId), JSON.stringify({
        startTime,
        questions: qs,
        answers: {},
      }));

      setQuestions(qs);
      setAnswers({});
      setCurrentIndex(0);
      setTimeLeft(QUIZ_DURATION);
      setResult(null);
      setName("");
      setQuizState("active");
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = { ...answers, [currentIndex]: optionIndex };
    setAnswers(newAnswers);

    // Save to localStorage
    const stored = localStorage.getItem(getStorageKey(chapterId));
    if (stored) {
      const parsed = JSON.parse(stored);
      localStorage.setItem(getStorageKey(chapterId), JSON.stringify({
        ...parsed,
        answers: newAnswers,
      }));
    }
  };

    const handleSubmitQuiz = async () => {
        if (timerRef.current) clearInterval(timerRef.current);

        try {
            const ipCheck = await checkQuizIP(chapterId);
            if (ipCheck.exists) {
            // IP already exists — submit directly with saved name
            setSavedName(ipCheck.name);
            await submitWithName(ipCheck.name);
            } else {
            // New IP — ask for name
            setQuizState("name_input");
            }
        } catch {
            // Fallback to name input if check fails
            setQuizState("name_input");
        }
    };

    const submitWithName = async (submittedName: string) => {
        setSubmitLoading(true);
        try {
            const stored = localStorage.getItem(getStorageKey(chapterId));
            const { startTime } = stored ? JSON.parse(stored) : { startTime: Date.now() };
            const timeTaken = Math.floor((Date.now() - startTime) / 1000);

            // Calculate current attempt score
            const currentScore = questions.reduce((acc, q, i) => {
            return answers[i] === q.correctAnswer ? acc + 1 : acc;
            }, 0);

            const formattedAnswers = questions.map((q, i) => ({
            questionId: q._id,
            selectedAnswer: answers[i] ?? -1,
            correctAnswer: q.correctAnswer,
            isCorrect: answers[i] === q.correctAnswer,
            }));

            const res = await submitQuizScore({
            chapterId,
            subjectId,
            classLevel,
            name: submittedName,
            score: currentScore,
            total: questions.length,
            timeTaken,
            answers: formattedAnswers,
            });

            // Always show CURRENT attempt score, not the saved best
            setResult({
            score: currentScore,
            total: questions.length,
            saved: res.saved,
            improved: res.improved,
            });
            setQuizState("result");
            localStorage.removeItem(getStorageKey(chapterId));
            loadLeaderboard();
        } catch (e) {
            console.error(e);
        } finally {
            setSubmitLoading(false);
        }
    };

  const calculateScore = () => {
    return questions.reduce((acc, q, i) => {
      return answers[i] === q.correctAnswer ? acc + 1 : acc;
    }, 0);
  };

  const handleSubmitName = async () => {
    if (!name.trim()) return;
    await submitWithName(name.trim());
    };

  const handleRetry = () => {
    localStorage.removeItem(getStorageKey(chapterId));
    setQuizState("idle");
    setQuestions([]);
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setName("");
  };

  const getScoreMessage = (score: number, total: number) => {
    const pct = score / total;
    if (pct === 1) return { emoji: "🎉", msg: "Perfect Score!" };
    if (pct >= 0.75) return { emoji: "😊", msg: "Great Job!" };
    if (pct >= 0.5) return { emoji: "🙂", msg: "Good Effort!" };
    if (pct >= 0.25) return { emoji: "😐", msg: "Keep Practicing!" };
    return { emoji: "😟", msg: "Better Luck Next Time!" };
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-6">

      {/* Quiz Card */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        {/* Header */}
        <div className="bg-[#1A3A8F] px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-white font-bold text-base">Test your knowledge</h2>
            <p className="text-blue-200 text-xs mt-0.5">{chapterName} · {questions.length || 8} Questions</p>
          </div>
          {quizState === "active" && (
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-mono font-bold text-sm ${
              timeLeft <= 10 ? "bg-red-500 text-white animate-pulse" : "bg-white/20 text-white"
            }`}>
              <Clock size={14} />
              {formatTime(timeLeft)}
            </div>
          )}
        </div>

        {/* IDLE STATE */}
        {quizState === "idle" && (
          <div className="px-6 py-10 text-center space-y-4">
            <p className="text-gray-500 text-sm">
              Test yourself with {8} MCQ questions from <span className="font-semibold text-gray-700">{chapterName}</span>.
              You have <span className="font-semibold text-gray-700">5 minutes</span> to complete the quiz.
            </p>
            <button
              onClick={startQuiz}
              disabled={loading}
              className="bg-[#1A3A8F] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#0F2A6B] transition-colors disabled:opacity-60"
            >
              {loading ? "Loading..." : "Start Quiz"}
            </button>
          </div>
        )}

        {/* ACTIVE STATE */}
        {quizState === "active" && questions.length > 0 && (
          <div className="p-6 space-y-5">

            {/* Progress */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Q{currentIndex + 1} of {questions.length}</span>
              <span>{answeredCount}/{questions.length} answered</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1A3A8F] rounded-full transition-all"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question */}
            <p className="text-gray-800 font-medium leading-relaxed">
              Q{currentIndex + 1}. {questions[currentIndex].questionText}
            </p>

            {/* Options */}
            <div className="space-y-2.5">
              {questions[currentIndex].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all text-sm ${
                    answers[currentIndex] === i
                      ? "border-[#1A3A8F] bg-[#EEF3FF] text-[#1A3A8F] font-medium"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    answers[currentIndex] === i
                      ? "bg-[#1A3A8F] text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    {OPTION_LABELS[i]}
                  </span>
                  {option}
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                disabled={currentIndex === 0}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} /> Prev
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((p) => p + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-gray-300"
                >
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1A3A8F] text-white text-sm font-bold hover:bg-[#0F2A6B] transition-colors"
                >
                  Submit Quiz
                </button>
              )}
            </div>

            {/* Question dots */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {questions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                    i === currentIndex
                      ? "bg-[#1A3A8F] text-white"
                      : answers[i] !== undefined
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* NAME INPUT STATE */}
        {quizState === "name_input" && (
          <div className="px-6 py-10 text-center space-y-5">
            <div className="space-y-1">
              <p className="text-gray-800 font-bold text-lg">Quiz Complete!</p>
              <p className="text-gray-500 text-sm">
                Enter your name to save your score and appear on the leaderboard.
              </p>
            </div>
            <div className="max-w-xs mx-auto space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmitName()}
                placeholder="Your name"
                maxLength={50}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1A3A8F] text-center"
              />
              <button
                onClick={handleSubmitName}
                disabled={!name.trim() || submitLoading}
                className="w-full bg-[#1A3A8F] text-white font-bold py-3 rounded-xl hover:bg-[#0F2A6B] transition-colors disabled:opacity-50"
              >
                {submitLoading ? "Saving..." : "Save & See Results"}
              </button>
              <button
                onClick={handleRetry}
                className="w-full text-gray-400 text-xs hover:text-gray-600 transition-colors"
              >
                Skip & discard score
              </button>
            </div>
          </div>
        )}

        {/* RESULT STATE */}
        {quizState === "result" && result && (() => {
          const { emoji, msg } = getScoreMessage(result.score, result.total);
          return (
            <div className="px-6 py-10 text-center space-y-4">
              <div className="text-5xl">{emoji}</div>
              <div>
                <p className="text-gray-500 text-sm">your score</p>
                <p className="text-4xl font-bold text-[#1A3A8F]">
                  {result.score}<span className="text-gray-300">/{result.total}</span>
                </p>
              </div>
              <p className="font-bold text-gray-800 text-lg">{msg}</p>
              {!result.improved && (
                <p className="text-xs text-gray-400">Your previous best score was higher — keep it up!</p>
              )}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleRetry}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-[#1A3A8F] transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trophy size={18} className="text-yellow-500" />
          <h2 className="font-bold text-gray-800 text-base">
            Leaderboard — {chapterName}
          </h2>
        </div>

        {leaderboardLoading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : leaderboard.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            No scores yet — be the first to complete this quiz!
          </p>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry, index) => (
              <div
                key={entry._id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                  index === 0 ? "bg-yellow-50 border border-yellow-200" :
                  index === 1 ? "bg-gray-50 border border-gray-200" :
                  index === 2 ? "bg-orange-50 border border-orange-200" :
                  "bg-white border border-gray-100"
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  index === 0 ? "bg-yellow-400 text-white" :
                  index === 1 ? "bg-gray-400 text-white" :
                  index === 2 ? "bg-orange-400 text-white" :
                  "bg-gray-100 text-gray-500"
                }`}>
                  {index + 1}
                </span>
                <span className="flex-1 text-sm font-medium text-gray-700">{entry.name}</span>
                <span className="text-xs text-gray-400">{formatTime(entry.timeTaken)}</span>
                <span className="text-sm font-bold text-[#1A3A8F]">
                  {entry.score}/{entry.total}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}