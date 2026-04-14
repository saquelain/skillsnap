import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HeaderSection from "@/components/english/Header";
import ActivitiesList from "@/components/english/writingActivities/ActivitiesList";
import FAQ from "@/components/english/FAQ";
import Sidebar from "@/components/english/Sidebar";
import Image from "next/image";

import sectionimg1 from "@/public/assets/engimg/sectionimg/sectionimg1.png";
import sectionimg2 from "@/public/assets/engimg/sectionimg/sectionimg2.png";
import engimg1 from "@/public/assets/engimg/engimg1.png";
import engimg2 from "@/public/assets/engimg/engimg2.png";

export default function WritingSectionActivities() {
  const allActivities = [
    {
      title: "1. Story Completion",
      desc: "Start a story and let them finish it in their own way. This activity encourages imagination and helps children think creatively.",
    },
    {
      title: "2. Daily Journal Writing",
      desc: "Encourage kids to write about their day or thoughts. Journaling helps children organize their ideas and express emotions.",
    },
    {
      title: "3. Letter Writing",
      desc: "Ask children to write letters to friends, family, or even their favorite characters. This improves sentence structure and teaches communication.",
    },
    {
      title: "4. Picture-Based Writing",
      desc: "Show an image and ask kids to write a story based on it. Visual prompts make writing easier and more engaging.",
    },
    {
      title: "5. Role-play Writing",
      desc: "Give children a character like a superhero or teacher to write from their perspective.",
    },
    {
      title: "6. Word Prompt Challenge",
      desc: "Provide 3-5 random words and ask kids to create a story using them. This challenges their creativity.",
    },
    {
      title: "7. Comic Strip Writing",
      desc: "Let kids create their own comic strips with dialogues. This makes writing fun and visual.",
    },
    {
      title: "8. Dialogue Writing",
      desc: "Ask children to write a conversation between two characters. This improves understanding of tone.",
    },
    {
      title: "9. Sentence Expansion",
      desc: "Give a simple sentence and ask kids to expand it with more details.",
    },
    {
      title: "10. Creative Ending Challenge",
      desc: "Give a known story and ask children to change the ending.",
    },
  ];

  const popularTopics = [
    "10 Fun Writing Activities for Kids (Age 7+)",
    "15 Easy Essay Topics for School Students",
    "100 Daily Use English Words with Meanings (PDF)",
    "Simple English Sentences for Beginners",
    "100+ Words Starting with A to Z",
    "12 Months Names in English",
    "Best Diary Books for Kids",
    "Letter Writing Format (Formal & Informal)",
    "Paragraph Writing Examples",
    "Sample Paragraphs for Students",
  ];

  const faqData = [
    {
      question:
        "What are the best engaging learning activities for 7-year-olds?",
      answer:
        "The best activities involve a mix of storytelling, puzzles, and creative projects that keep children engaged while building life skills.",
    },
    {
      question: "How can I make learning fun for my child at home?",
      answer:
        "Use games, visuals, and interactive writing prompts to keep them interested.",
    },
    {
      question: "Why are activity-based learning methods important?",
      answer:
        "They help in better retention and make the learning process more natural.",
    },
    {
      question: "How much time should a 7-year-old spend on activities?",
      answer: "Around 30-45 minutes of focused creative activities is ideal.",
    },
    {
      question: "Can these activities improve my child's academic performance?",
      answer: "Yes, they enhance vocabulary, grammar, and structural thinking.",
    },
    {
      question: "How do I know if my child is benefiting from these?",
      answer:
        "You will notice increased confidence and better expression of ideas.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <HeaderSection
        title="10 Fun Writing Activities for Kids (Age 7+)"
        subtitle="English | English Essays & Writing Resources / 10 Fun Writing Activities for Kids (Age 7+)"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">
         <div className="lg:w-[70%] space-y-4">
  <p className="text-gray-600 leading-relaxed">
    Writing is more than just putting words on paper—it’s a powerful way for children to express ideas, build creativity, and improve communication skills. At the age of 7, kids are ready to explore writing in fun ways.
  </p>

  <p className="text-gray-600 leading-relaxed">
    These engaging writing activities are designed to spark imagination, strengthen language skills, and help children develop confidence in expressing themselves.
  </p>

            {/* FIRST IMAGE */}
            <div className="mb-10 text-center">
              <Image
                src={sectionimg1}
                alt="Writing Activity"
                className="w-full rounded-xl"
              />
              <p className="text-sm font-bold mt-3 text-gray-700 italic underline">
                A girl sits at a desk with a book and a picture of a girl
                reading a book
              </p>
            </div>

            <h2 className="text-2xl font-bold mb-8 text-gray-800">
              Top 10 Fun Writing Activities for Kids
            </h2>

            {/* POINTS 1 TO 6 */}
            <ActivitiesList activities={allActivities.slice(0, 6)} />

            {/* SECOND IMAGE - AFTER POINT 6 */}
            <div className="my-12 text-center">
              <Image
                src={sectionimg2}
                alt="Kids Illustration"
                className="w-full rounded-xl"
              />
              <p className="text-sm font-bold mt-3 text-gray-700 italic underline">
                Hand drawn children with animals illustration
              </p>
            </div>

            {/* POINTS 7 TO 10 */}
            <ActivitiesList activities={allActivities.slice(6, 10)} />

            {/* CONCLUSION SECTION */}
            <div className="mt-10 mb-10">
              <h3 className="text-lg md:text-xl font-bold mb-4 text-gray-900 uppercase tracking-wide">
                Conclusion
              </h3>
              <p className="text-gray-600 leading-relaxed italic">
                Writing is an skill that grows with practice and creativity. By
                introducing fun and engaging activities, you can help kids build
                a strong foundation in writing while enjoying the process. The
                key is to make writing feel like play—not pressure. When
                children enjoy writing, they naturally become better at
                expressing themselves and building confidence.
              </p>
            </div>

            <FAQ faqs={faqData} />
          </div>

          <aside className="lg:w-[30%]">
            <Sidebar
              title="Popular Topics"
              otherSubjects={popularTopics}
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
