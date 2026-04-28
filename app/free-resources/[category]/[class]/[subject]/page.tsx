"use client";

import { useParams } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Sidebar from "@/components/shared/PageSidebar";
import engimg1 from "@/public/assets/engimg/engimg1.png";
import engimg2 from "@/public/assets/engimg/engimg2.png";
import FAQ from "@/components/shared/PageFAQ";
import PrepBenefitsBox from "@/components/resources/PrepBenefitsBox";
import { ResourceHero } from "@/components/resources/ResourceHero";
import LatestUpdates from "@/components/resources/LatestUpdates";
import CourseBooks from "@/components/resources/CourseBooks";
import ChaptersSection from "@/components/resources/ChaptersSection";

const COURSES = [
  {
    tag: "CORE",
    price: "11,999",
    original: "19,999",
    off: "40% off",
    bgColor: "bg-orange-100 text-orange-600",
    btnColor: "bg-orange-500",
  },
  {
    tag: "ACHIEVER",
    price: "22,999",
    original: "44,999",
    off: "40% off",
    bgColor: "bg-purple-100 text-purple-600",
    btnColor: "bg-orange-500",
  },
  {
    tag: "FUTURE PLUS",
    price: "31,999",
    original: "59,999",
    off: "40% off",
    bgColor: "bg-blue-100 text-blue-600",
    btnColor: "bg-orange-500",
  },
];

const faqs = [
  {
    question:
      "Are NCERT Solutions for Class 10 English enough for board exams?",
    answer:
      "Yes, NCERT solutions are designed according to CBSE guidelines and cover all important concepts, questions, and themes. Practicing them regularly helps students build strong answers and perform well in board exams.",
  },
  {
    question: "How is Skillsnap different from tuition or other learning apps?",
    answer:
      "Skillsnap focuses on structured, chapter-wise solutions and exam-oriented content that is easy to understand, making self-study more effective.",
  },
  {
    question:
      "Do these solutions cover both First Flight and Footprints Without Feet?",
    answer:
      "Yes, the solutions comprehensively cover all chapters and poems from both the prescribed NCERT textbooks.",
  },
  {
    question: "Are the solutions updated for the 2025–26 CBSE syllabus?",
    answer:
      "Absolutely. All our content and solutions are strictly aligned with the latest CBSE syllabus and examination pattern for the 2025–26 academic session.",
  },
  {
    question: "How can these solutions improve my writing skills?",
    answer:
      "By providing well-structured answers and explaining the context, these solutions help you understand how to frame your own answers effectively.",
  },
  {
    question: "Can I use these solutions for quick revision before exams?",
    answer:
      "Yes, the chapter-wise summaries and important questions make them perfect for a quick and thorough revision.",
  },
  {
    question:
      "Are these solutions helpful for understanding difficult chapters?",
    answer:
      "Yes, we break down complex themes and difficult vocabulary into simpler terms to ensure you understand every chapter deeply.",
  },
  {
    question:
      "Do I need additional reference books along with these solutions?",
    answer:
      "While these solutions are comprehensive, they are best used alongside your NCERT textbooks for a complete understanding.",
  },
  {
    question: "Can I access these solutions chapter-wise?",
    answer:
      "Yes, all solutions are organized chapter-wise, allowing you to jump directly to the topic you need.",
  },
  {
    question: "Are these solutions suitable for self-study?",
    answer:
      "Yes, they are designed in student-friendly language specifically to facilitate independent learning.",
  },
  {
    question: "Do these solutions include important questions for exams?",
    answer:
      "Yes, besides textbook questions, we provide answers to frequently asked and important questions from an exam perspective.",
  },
];

const prepPoints = [
  "All chapters from First Flight and Footprints Without Feet are covered, ensuring students don’t miss any important topics.",
  "Each answer is written in a simple, step-by-step format to help students understand themes, characters, and concepts easily.",
  "Answers are designed based on CBSE patterns, helping students write precise and high-scoring responses in exams.",
  "Content is broken into summaries, key questions, and important points, making revision quick and effective.",
  "Regular practice with well-structured answers helps students improve grammar, vocabulary, and answer presentation.",
  "Students can easily navigate chapter-wise solutions and revise concepts without confusion.",
];

export default function ResourcePage() {
  const params = useParams();
  const subject = (params?.subject as string) || "english";
  const classParam = (params?.class as string) || "class-10";

  const subjectName = subject.replace("-", " ");
  const className = classParam.replace("-", " ").toUpperCase();

  return (
    <div className="bg-[#FAFBFD] min-h-screen font-sans">
      <Navbar />

      <ResourceHero className={className} subjectName={subjectName} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT */}
          <div className="lg:w-[72%] space-y-10">
            {/* Latest Updates */}
            <LatestUpdates />

            {/* CourseBooks */}
            <CourseBooks />

            {/* Courses */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Latest Courses for You
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {COURSES.map((course, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
                  >
                    <div className="h-32 bg-gray-200 relative">
                      <span
                        className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-bold ${course.bgColor}`}
                      >
                        {course.tag}
                      </span>

                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url('https://via.placeholder.com/300x150')`,
                        }}
                      />
                    </div>

                    <div className="p-4 flex flex-col flex-grow">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">
                          ₹{course.price}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          ₹{course.original}
                        </span>
                        <span className="text-xs text-orange-500 font-bold">
                          {course.off}
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold mt-2 leading-tight">
                        CBSE Class 10 | Future for Learning | 2026-27
                      </h4>

                      <p className="text-sm text-gray-500 mt-2 flex-grow">
                        Covers all subjects with structured learning, tests &
                        doubt solving.
                      </p>

                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 text-sm font-semibold py-2 border border-blue-800 text-blue-800 rounded-md">
                          View Details
                        </button>
                        <button
                          className={`flex-1 text-sm font-semibold py-2 text-white rounded-md ${course.btnColor}`}
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapters */}
            <ChaptersSection />
            <PrepBenefitsBox
              title="How SkillSnap's NCERT Class 10 English Solutions Help in Exam Preparation"
              points={prepPoints}
            />

            <FAQ faqs={faqs} />
          </div>

          {/* RIGHT */}
          <aside className="lg:w-[28%] space-y-6">
            <div className="bg-[#F2F2F7] p-5 rounded-xl">
              <h3 className="font-bold text-gray-800 mb-4 text-xl">
                NCERT Solutions For Class 10
              </h3>

              <ul className="space-y-3 text-blue-700 font-semibold text-base">
                <li className="cursor-pointer hover:underline">
                  NCERT Solutions For Class 10 Math
                </li>
                <li className="cursor-pointer hover:underline">
                  NCERT Solutions For Class 10 Science
                </li>
                <li className="cursor-pointer hover:underline">
                  NCERT Solutions For Class 10 Social Science
                </li>
              </ul>
            </div>

            <Sidebar
              title="CBSE Class 10 Study Materials"
              otherSubjects={[
                "Revision Notes",
                "Important Questions",
                "Sample Papers",
              ]}
              img1={engimg1}
              img2={engimg2}
            />
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
