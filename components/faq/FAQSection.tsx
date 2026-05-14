// components/faq/FAQSection.tsx
"use client";

import { useState, useMemo } from "react";
import { Plus, Minus, Search, X } from "lucide-react";

// ── Tabs ─────────────────────────────────────────────────────────────────────

const tabs = [
  "All",
  "General Questions",
  "Courses & Content",
  "Pricing & Access",
  "Account & Usage",
  "Technical Support",
  "Parents Section",
];

// ── New FAQ Content ───────────────────────────────────────────────────────────

const faqs = [
  // General Questions
  {
    tab: "General Questions",
    q: "What is SkillSnap Learning, and how does it work?",
    a: "SkillSnap Learning is a web-based learning platform that caters to students in Classes 6 to 10. We provide courses based on chapters in subjects such as Mathematics, Science, English, Social Studies, and Programming. Students can access these courses, watch video explanations, take tests, and monitor their performance in one location via our mobile application and website.",
  },
  {
    tab: "General Questions",
    q: "Which classes and boards does SkillSnap Learning support?",
    a: "The SkillSnap Learning classes that are currently available include online learning programs for classes from Class 6 to Class 10 for those children who follow the syllabus as prescribed by the CBSE board. We are also continuously trying to extend our services to all other boards.",
  },
  {
    tab: "General Questions",
    q: "Is SkillSnap Learning available on mobile and desktop?",
    a: "Absolutely. SkillSnap Learning can be accessed through the website or even through our mobile application. Students can study using their smartphones, tablets, or even a computer, depending on whatever device they prefer to use.",
  },
  {
    tab: "General Questions",
    q: "Who are the teachers and educators at SkillSnap Learning?",
    a: "At SkillSnap Learning, we collaborate with seasoned educators who have been carefully chosen for their exceptional skills at explaining the subject matter. We ensure that our educators are equipped with the skills to facilitate learning in a manner that is easy for students to grasp and remember.",
  },
  {
    tab: "General Questions",
    q: "Is SkillSnap Learning safe for school students?",
    a: "Yes, without a doubt. This online learning portal has been designed exclusively for students enrolled in schools. It is completely free of advertisements, spam, and other distractions. We value the security and privacy of our students.",
  },

  // Courses & Content
  {
    tab: "Courses & Content",
    q: "What subjects are available on SkillSnap Learning?",
    a: "The current SkillSnap Learning classes include Math, Science, English, Social Science, and Coding courses for students from Class 6 to Class 10. All these courses are offered on an online basis, following a well-defined chapter-wise structure.",
  },
  {
    tab: "Courses & Content",
    q: "Are the courses on SkillSnap Learning aligned with the CBSE syllabus?",
    a: "Absolutely. All the lessons available at SkillSnap Learning are completely aligned with the CBSE curriculum from Classes 6 through 10. All topics taught in our courses are a part of your academic syllabus as well, which helps you get ready for all kinds of exams and tests.",
  },
  {
    tab: "Courses & Content",
    q: "Does SkillSnap Learning provide notes and study material to download?",
    a: "Yes. Notes for each lesson in SkillSnap Learning can be downloaded for each chapter, and there are also revision papers and worksheet exercises for students to download.",
  },
  {
    tab: "Courses & Content",
    q: "Are there quizzes and practice tests on SkillSnap Learning?",
    a: "Yes, indeed. SkillSnap Learning provides quizzes for each chapter along with additional questions at the end of each lesson to assess students' knowledge and determine which areas require further clarification.",
  },
  {
    tab: "Courses & Content",
    q: "How often is the course content updated on SkillSnap Learning?",
    a: "SkillSnap Learning keeps track of all the changes made in the CBSE syllabus and makes necessary changes to its courses. Whenever there is an update to any chapter or subject, the new version of the study material will be provided to students automatically.",
  },

  // Pricing & Access
  {
    tab: "Pricing & Access",
    q: "How much does SkillSnap Learning cost?",
    a: "At SkillSnap Learning, we provide you with various pricing options which depend on your preferences. You may check out the Courses page to get updated prices for each subject or combination packages. In addition, we also hold some seasonal offers at certain times of the year.",
  },
  {
    tab: "Pricing & Access",
    q: "Is there a free trial available on SkillSnap Learning?",
    a: "Indeed. SkillSnap Learning allows you to try out certain lessons for free before making up your mind on whether or not you should use this service. For further information, feel free to contact one of our academic counsellors.",
  },
  {
    tab: "Pricing & Access",
    q: "Can I buy a course for a single subject on SkillSnap Learning?",
    a: "Absolutely! With SkillSnap Learning, kids get the opportunity to sign up for individual courses or bundles that include multiple subjects. It's totally up to you where the extra help is needed.",
  },
  {
    tab: "Pricing & Access",
    q: "Does SkillSnap Learning offer any discounts or scholarship programmes?",
    a: "SkillSnap Learning from time to time provides discounts during festive occasions and for early enrollments, as well as for new enrollments. We are also coming up with scholarship programs for meritorious students.",
  },
  {
    tab: "Pricing & Access",
    q: "Can I get a refund if my child does not find the course useful?",
    a: "There is a SkillSnap Learning Refund Policy, which is applicable in certain situations during a specific period after purchase. For more details about the policy of refunds, feel free to inquire through info@skillsnaplearning.com.",
  },

  // Account & Usage
  {
    tab: "Account & Usage",
    q: "How do I create an account on SkillSnap Learning?",
    a: "Signing up for SkillSnap Learning is not complicated at all. You just need to visit our website or install the SkillSnap Learning app, tap on the Sign Up button, and provide the basic information of your child, such as their name, class, and contact details.",
  },
  {
    tab: "Account & Usage",
    q: "Can one SkillSnap Learning account be used by multiple children?",
    a: "At present, each SkillSnap Learning account is designed for only one student. In case of multiple children using our services, we recommend setting up different accounts for each of them so that their respective performances can be recorded separately.",
  },
  {
    tab: "Account & Usage",
    q: "How do I reset my password on SkillSnap Learning?",
    a: "In case you have forgotten your password, all you have to do is click on 'Forgot Password' at the SkillSnap Learning Login page, either through the website or the mobile app. All you need to do is enter your registered email address.",
  },
  {
    tab: "Account & Usage",
    q: "Can students access SkillSnap Learning without an internet connection?",
    a: "Some material available on SkillSnap Learning can be downloaded and used offline as well. However, in order to use video tutorials and other online features, a good internet connection is mandatory.",
  },
  {
    tab: "Account & Usage",
    q: "How do I update my child's profile or Class on SkillSnap Learning?",
    a: "Parents have the ability to edit their children's profile information, such as Class and school board, along with their contact details, through the SkillSnap Learning application or website within the account settings tab.",
  },

  // Technical Support
  {
    tab: "Technical Support",
    q: "The SkillSnap Learning app is not working on my phone. What should I do?",
    a: "In case you are having trouble with the SkillSnap Learning app, we suggest that you first check your internet connectivity and ensure that the app is upgraded to its latest version. In case the issue persists, please uninstall and reinstall the app. You can contact us via email at info@skillsnaplearning.com or through WhatsApp at +91 9311933962.",
  },
  {
    tab: "Technical Support",
    q: "Why are videos not playing properly on SkillSnap Learning?",
    a: "Problems with video playbacks in SkillSnap Learning are mostly due to poor connectivity. We recommend you connect your device to a stronger Wi-Fi network or reduce the video quality from the settings tab in the player. Should this not solve the problem, please get in touch with our tech support department.",
  },
  {
    tab: "Technical Support",
    q: "How do I download the SkillSnap Learning app on my device?",
    a: "You can get the SkillSnap Learning application on the Google Play Store and Apple's App Store. All you need to do is download the application from the store by typing SkillSnap Learning.",
  },
  {
    tab: "Technical Support",
    q: "I am not receiving OTP or login emails from SkillSnap Learning. What should I do?",
    a: "In case you do not receive any OTP or emails regarding logging in, please make sure to check the Spam/Junk folder as well. Please make sure that the email address associated with us is entered correctly. In case the problem persists, please contact us via call or WhatsApp.",
  },
  {
    tab: "Technical Support",
    q: "Can SkillSnap Learning be accessed on a smart TV or tablet?",
    a: "Yes. The SkillSnap Learning portal can be accessed via any device with a web browser, such as tablets and even smart televisions. To ensure that the users get an optimal experience, we strongly recommend using the app on smartphones or tablets and using the website via laptops/desktops.",
  },

  // Parents Section
  {
    tab: "Parents Section",
    q: "How can parents monitor their child's progress on SkillSnap Learning?",
    a: "Parents get their hands on the reports of their children's performance and quiz results, along with the learning activities that have been completed, through SkillSnap Learning. This can be done from the parent section of the website or app.",
  },
  {
    tab: "Parents Section",
    q: "Is SkillSnap Learning appropriate and safe for children under 18?",
    a: "Indeed. SkillSnap Learning is made exclusively for school-going children between the ages of 10 and 18 years. The site is entirely secure since there are no ads, no irrelevant content, and no socialising with strangers. Data protection protocols have been put in place for all your child's data.",
  },
  {
    tab: "Parents Section",
    q: "How is SkillSnap Learning better than sending my child to a tuition centre?",
    a: "By using SkillSnap Learning, you give your child an opportunity to receive highly professional online classes right at home without any travel time or batch timing issues. All classes can be repeated as often as desired by the child, while parents always know what's going on.",
  },
  {
    tab: "Parents Section",
    q: "Can parents speak to an academic counsellor before enrolling their child?",
    a: "Of course. SkillSnap Learning advises parents to consult our academic counsellors before making a decision. They can reach out to us at +91 9217374255 or +91 9311933962 on WhatsApp or complete the contact form at www.skillsnaplearning.com.",
  },
  {
    tab: "Parents Section",
    q: "What should I do if my child is struggling even after using SkillSnap Learning?",
    a: "If there is any topic that your child feels is hard despite having gone through the lessons, do not hesitate to contact us. Doubt-solving assistance is provided at SkillSnap Learning, and we will be able to figure out where exactly the problem lies and what needs to be done.",
  },
];

// ── FAQ Item ──────────────────────────────────────────────────────────────────

function FAQItem({ q, a, isOpen, onToggle }: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        border: isOpen ? "1.5px solid #1A3A8F" : "1.5px solid #E8ECF4",
        boxShadow: isOpen ? "0 4px 20px rgba(26,58,143,0.08)" : "none",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left bg-transparent border-none cursor-pointer"
        style={{ background: isOpen ? "#F8FAFF" : "white" }}
      >
        <span
          className="text-[14px] sm:text-[15px] font-semibold leading-snug transition-colors duration-200"
          style={{ color: isOpen ? "#1A3A8F" : "#1C2333" }}
        >
          {q}
        </span>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200"
          style={{ background: isOpen ? "#1A3A8F" : "#F3F4F6" }}
        >
          {isOpen
            ? <Minus size={13} style={{ color: "white" }} />
            : <Plus  size={13} style={{ color: "#6B7280" }} />
          }
        </div>
      </button>

      {isOpen && (
        <div
          className="px-5 sm:px-6 pb-5"
          style={{ background: "#F8FAFF", animation: "ssFaqIn 0.18s ease" }}
        >
          <div className="h-px mb-4" style={{ background: "#E8ECF4" }} />
          <p className="text-[13px] sm:text-[14px] text-[#4B5563] leading-relaxed">
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Pagination ────────────────────────────────────────────────────────────────

function Pagination({ currentPage, totalPages, onPageChange }: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 3) return [1, 2, 3, "...", totalPages];
    if (currentPage >= totalPages - 2) return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
        style={{
          border: "1.5px solid #E8ECF4",
          background: "white",
          color: currentPage === 1 ? "#D1D5DB" : "#1C2333",
        }}
      >
        ‹
      </button>

      {getPages().map((page, i) =>
        page === "..." ? (
          <span key={i} className="w-9 h-9 flex items-center justify-center text-[#6B7280] text-sm">
            ...
          </span>
        ) : (
          <button
            key={i}
            onClick={() => onPageChange(page as number)}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-[13px] font-semibold transition-all"
            style={{
              border: currentPage === page ? "1.5px solid #1A3A8F" : "1.5px solid #E8ECF4",
              background: currentPage === page ? "#1A3A8F" : "white",
              color: currentPage === page ? "white" : "#6B7280",
            }}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
        style={{
          border: "1.5px solid #E8ECF4",
          background: "white",
          color: currentPage === totalPages ? "#D1D5DB" : "#1C2333",
        }}
      >
        ›
      </button>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function FAQSection() {
  const [activeTab, setActiveTab]     = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex]     = useState<number | null>(null);

  const itemsPerPage = 6;

  const filteredFaqs = useMemo(() => {
    let result = faqs;
    if (activeTab !== "All") result = result.filter((f) => f.tab === activeTab);
    const trimmed = searchQuery.trim().toLowerCase();
    if (trimmed) result = result.filter((f) =>
      f.q.toLowerCase().includes(trimmed) || f.a.toLowerCase().includes(trimmed)
    );
    return result;
  }, [activeTab, searchQuery]);

  const totalPages    = Math.ceil(filteredFaqs.length / itemsPerPage);
  const paginatedFaqs = filteredFaqs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSearchQuery("");
    setOpenIndex(null);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
    setOpenIndex(null);
  };

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">

        {/* Search */}
        <div
          className="flex items-center gap-3 px-5 py-3.5 rounded-2xl"
          style={{ border: "1.5px solid #E8ECF4", background: "white" }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#1A3A8F")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#E8ECF4")}
        >
          <Search size={16} style={{ color: "#9CA3AF", flexShrink: 0 }} />
          <input
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search your question..."
            className="w-full outline-none text-[14px] text-[#1C2333] placeholder:text-[#9CA3AF]"
          />
          {searchQuery && (
            <button onClick={() => { setSearchQuery(""); setCurrentPage(1); }}>
              <X size={15} style={{ color: "#9CA3AF" }} />
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className="px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 border-none cursor-pointer"
              style={{
                background: activeTab === tab ? "#1A3A8F" : "#F3F4F6",
                color: activeTab === tab ? "white" : "#6B7280",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="flex flex-col gap-3">
          {paginatedFaqs.length > 0 ? (
            paginatedFaqs.map((item, i) => (
              <FAQItem
                key={i}
                q={item.q}
                a={item.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))
          ) : (
            <div
              className="flex flex-col items-center gap-3 py-16 rounded-2xl"
              style={{ border: "1px solid #E8ECF4" }}
            >
              <Search size={32} style={{ color: "#D1D5DB" }} />
              <p className="text-[14px] text-[#6B7280] text-center">
                No results found{searchQuery ? ` for "${searchQuery}"` : ""}{" "}
                {activeTab !== "All" ? `in ${activeTab}` : ""}.
              </p>
            </div>
          )}
        </div>

        {/* Result count */}
        {(searchQuery || activeTab !== "All") && filteredFaqs.length > 0 && (
          <p className="text-center text-[12px] text-[#9CA3AF]">
            {filteredFaqs.length} result{filteredFaqs.length !== 1 ? "s" : ""} found
            {activeTab !== "All" ? ` in ${activeTab}` : ""}
            {searchQuery ? ` for "${searchQuery}"` : ""}
          </p>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

      </div>

      <style>{`
        @keyframes ssFaqIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}