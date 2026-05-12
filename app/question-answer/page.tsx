import { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import QALandingClient from "@/components/qa/QALandingClient";

export const metadata: Metadata = {
  title: "MCQ Questions & Answers | SkillSnap Learning",
  description: "Practice MCQ questions chapter-wise for CBSE Classes 6-12. Select your grade and subject to begin.",
  alternates: {
    canonical: "https://www.skillsnaplearning.com/question-answer",
  },
};

export default function QuestionAnswerPage() {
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
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "QAPage",
              "name": "MCQ Questions & Answers | SkillSnap Learning",
              "description": "Practice MCQ questions chapter-wise for CBSE Classes 6-12. Select your grade and subject to begin.",
              "url": "https://www.skillsnaplearning.com/question-answer"
            },
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": "MCQ Questions & Answers for CBSE Classes 6-12",
              "description": "Practice MCQ questions chapter-wise for CBSE Classes 6-12. Select your grade and subject to begin.",
              "url": "https://www.skillsnaplearning.com/question-answer",
              "publisher": {
                "@type": "Organization",
                "name": "SkillSnap Learning",
                "url": "https://www.skillsnaplearning.com"
              }
            }
          ])
        }}
      />
      <QALandingClient />
      <Footer />
    </div>
  );
}