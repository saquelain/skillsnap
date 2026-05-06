import { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import QALandingClient from "@/components/qa/QALandingClient";

export const metadata: Metadata = {
  title: "MCQ Questions & Answers | SkillSnap Learning",
  description: "Practice MCQ questions chapter-wise for CBSE Classes 6-12. Select your grade and subject to begin.",
};

export default function QuestionAnswerPage() {
  return (
    <div className="bg-[#FAFBFD] min-h-screen font-sans">
      <Navbar />
      <QALandingClient />
      <Footer />
    </div>
  );
}