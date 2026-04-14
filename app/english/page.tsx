import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

import Header from "@/components/english/Header";
import MainContent from "@/components/english/MainContent";
import Sidebar from "@/components/english/Sidebar";
import FAQ from "@/components/english/FAQ";

import engimg1 from "@/public/assets/engimg/engimg1.png";
import engimg2 from "@/public/assets/engimg/engimg2.png";

export default function Page() {
  const faqs = [
    {
      question: "How can I improve my English quickly?",
      answer:
        "Practice daily, focus on grammar basics, and use new words in sentences.",
    },
    {
      question: "Is SkillSnap suitable for beginners?",
      answer:
        "Yes, SkillSnap provides foundational resources tailored for beginners to advanced learners.",
    },
    {
      question: "Do you provide writing practice?",
      answer:
        "Yes, we offer various prompts and activities specifically designed to improve writing skills.",
    },
    {
      question: "Are these resources useful for exams?",
      answer:
        "Absolutely. These resources cover essential topics that are commonly tested in school exams.",
    },
    {
      question: "Can I download notes or PDFs?",
      answer:
        "Yes, many of our resources come with a downloadable PDF option for offline study.",
    },
  ];
  const otherSubjects = ["Math", "Science", "Social Science", ""];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <Header
        title="English"
        subtitle="Master English with Confidence: Grammar, Writing & Vocabulary"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <MainContent />
        <Sidebar
          title="Other Subjects"
          otherSubjects={otherSubjects}
          img1={engimg1}
          img2={engimg2}
        />
      </div>

      <FAQ faqs={faqs} />

      <Footer />
    </div>
  );
}
