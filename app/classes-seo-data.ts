// /app/classes-seo-data.ts

export const CLASSES_SEO_DATA: Record<string, {
  heroHeading: string;
  sectionIntro?: {        // ← add this (optional with ? so classes 7-10 won't break)
    title: string;
    description: string;
  };
  accordionSections: {
    title: string;
    description?: string;
    bullets?: string[];
    subsections?: {
      description?: string;
      bullets?: string[];
    }[];
  }[];
  faqs: {
    q: string;
    a: string;
    cta?: boolean;
  }[];
  faqSchema: {
    question: string;
    answer: string;
  }[];
}> = {
  "6": {
    heroHeading: "Class 6 CBSE Courses & Online Olympiad Coaching – Learn, Practice And Grow",

    sectionIntro: {
      title: "Learn Smart. Practice Daily. Grow Confidence.",
      description: "Give your child a strong academic foundation with our CBSE course for Class 6, combined with expert-led Online Olympiad Coaching for Class 6. Designed as per the latest CBSE curriculum, our program helps students master concepts, improve problem-solving skills, and excel in competitive Olympiad exams—all from the comfort of home.",
    },

    accordionSections: [
      {
        title: "Why Class 6 Is the Right Time to Start Strong",
        description: "Class 6 is a turning point in a student's academic journey. Subjects become more conceptual, and logical thinking starts playing a major role. Our Class 6 online classes focus on building clarity, confidence, and curiosity—preparing students not only for school exams but also for the Olympiad for Class 6.",
      },
      {
        title: "Complete CBSE Course for Class 6",
        description: "Our structured CBSE course for Class 6 strictly follows NCERT guidelines and covers all major subjects:",
        bullets: [
          "Mathematics",
          "Science",
          "English",
          "Social Science",
          "Mental Ability (for Olympiad preparation)",
        ],
        subsections: [
          {
            description: "Each topic is taught through live and recorded sessions, real-life examples, and regular practice worksheets to ensure deep understanding.",
          }
        ]
      },
      {
        title: "Online Olympiad Coaching for Class 6",
        description: "Prepare your child to compete and succeed with our result-oriented Online Olympiad Coaching for Class 6. We offer specialized training for:",
        bullets: [
          "Maths Olympiad",
          "Science Olympiad",
          "Logical Reasoning & Mental Ability",
          "School-level and National-level Olympiads",
        ],
        subsections: [
          {
            description: "Our Olympiad coaching online program focuses on advanced problem-solving techniques, time management, and exam strategy—giving students a competitive edge.",
          }
        ]
      },
      {
        title: "What Makes Our Olympiad for Class 6 Program Different?",
        bullets: [
          "Concept-based learning aligned with CBSE",
          "Expert faculty with Olympiad teaching experience",
          "Interactive Class 6 online classes",
          "Topic-wise tests and mock Olympiad exams",
          "Detailed performance analysis and feedback",
          "Learn anytime, anywhere",
        ],
        subsections: [
          {
            description: "We ensure that students don't just memorize answers but truly understand concepts—essential for excelling in any Olympiad for Class 6.",
          }
        ]
      },
      {
        title: "Why a Foundation Course in Class 6 Matters",
        description: "Class 6 marks the shift from basic learning to conceptual understanding. A strong foundation at this stage helps students:",
        bullets: [
          "Understand subjects deeply instead of rote memorization",
          "Develop analytical and reasoning skills",
          "Perform better in school exams",
          "Prepare early for the Olympiad for Class 6 and future competitive exams",
        ],
        subsections: [
          {
            description: "With interactive Class 6 online classes, students learn at their own pace while staying academically ahead.",
          }
        ]
      },
      {
        title: "Learn. Practice. Grow.",
        subsections: [
          {
            description: "Our learning model is simple and effective:",
            bullets: [
              "Learn – Clear explanations through live and recorded sessions",
              "Practice – Worksheets, quizzes, and Olympiad-level questions",
              "Grow – Track progress with regular assessments and expert guidance",
            ]
          },
          {
            description: "This approach helps students stay confident in school exams and perform exceptionally well in Olympiad for Class 6 competitions.",
          }
        ]
      },
      {
        title: "Enroll Today for Class 6 Online Classes",
        description: "Help your child build a strong academic base and unlock their true potential with our CBSE course for Class 6 and Online Olympiad Coaching for Class 6.",
        bullets: [
          "Start learning smart",
          "Practice with purpose",
          "Grow into a confident achiever",
        ],
        subsections: [
          {
            description: "Enroll now and give your child the advantage they deserve.",
          }
        ]
      },
    ],

    faqs: [
      {
        q: "What are the various courses in Class 6 of CBSE?",
        a: "The CBSE curriculum for Class 6 is designed to strengthen fundamentals and introduce conceptual learning. The main subjects include Mathematics, Science, English, Hindi or a second language, Social Science (History, Geography, Civics), Computer Science or IT (in many schools), and General Knowledge or Value Education. Many students also opt for Class 6 online classes that offer flexible learning, recorded lessons, doubt-solving sessions, and early exposure to Olympiad for Class 6.",
      },
      {
        q: "What is the difference between CBSE and NCERT?",
        a: "CBSE (Central Board of Secondary Education) is the education board that designs the syllabus, conducts exams, and sets academic guidelines. NCERT (National Council of Educational Research and Training) is the organization that creates the textbooks followed by CBSE schools. In simple terms, CBSE decides what to study, while NCERT provides how to study through textbooks. Most Olympiad coaching online programs for Class 6 are based on CBSE syllabus and NCERT concepts.",
      },
      {
        q: "How to prepare for the Olympiad in Class 6?",
        a: "Preparing for the Olympiad for Class 6 requires more than rote learning. Students should build strong conceptual clarity using NCERT textbooks, practice application-based questions, focus on logical reasoning and mental ability, attempt mock tests and previous-year Olympiad papers, and learn time management strategies. Enrolling in Olympiad coaching online with interactive Class 6 online classes ensures structured preparation without stress.",
      },
      {
        q: "Why should Class 6 students participate in the Olympiad course?",
        a: "Participating in an Olympiad for Class 6 enhances logical thinking, improves problem-solving skills, builds early confidence, prepares students for future competitive exams, and improves school performance. Early exposure through Olympiad coaching online helps students develop a competitive mindset and a genuine love for learning.",
      },
      {
        q: "Why are NCERT Solutions important for Class 6 students?",
        a: "NCERT Solutions for Class 6 help students clearly understand basic concepts as per the CBSE syllabus. They provide accurate, step-by-step answers that improve concept clarity, build a strong foundation for higher classes, and boost confidence for school exams and Olympiad preparation.",
      },
    ],

    faqSchema: [
      {
        question: "What are the various courses in Class 6 of CBSE?",
        answer: "The CBSE curriculum for Class 6 is designed to strengthen fundamentals and introduce conceptual learning. The main subjects include Mathematics, Science, English, Hindi or a second language, Social Science (History, Geography, Civics), Computer Science or IT (in many schools), and General Knowledge or Value Education. Many students also opt for Class 6 online classes that offer flexible learning, recorded lessons, doubt-solving sessions, and early exposure to Olympiad for Class 6.",
      },
      {
        question: "What is the difference between CBSE and NCERT?",
        answer: "CBSE (Central Board of Secondary Education) is the education board that designs the syllabus, conducts exams, and sets academic guidelines. NCERT (National Council of Educational Research and Training) is the organization that creates the textbooks followed by CBSE schools. In simple terms, CBSE decides what to study, while NCERT provides how to study through textbooks. Most Olympiad coaching online programs for Class 6 are based on CBSE syllabus and NCERT concepts.",
      },
      {
        question: "How to prepare for the Olympiad in Class 6?",
        answer: "Preparing for the Olympiad for Class 6 requires more than rote learning. Students should build strong conceptual clarity using NCERT textbooks, practice application-based questions, focus on logical reasoning and mental ability, attempt mock tests and previous-year Olympiad papers, and learn time management strategies. Enrolling in Olympiad coaching online with interactive Class 6 online classes ensures structured preparation without stress.",
      },
      {
        question: "Why should Class 6 students participate in the Olympiad course?",
        answer: "Participating in an Olympiad for Class 6 enhances logical thinking, improves problem-solving skills, builds early confidence, prepares students for future competitive exams, and improves school performance. Early exposure through Olympiad coaching online helps students develop a competitive mindset and a genuine love for learning.",
      },
      {
        question: "Why are NCERT Solutions important for Class 6 students?",
        answer: "NCERT Solutions for Class 6 help students clearly understand basic concepts as per the CBSE syllabus. They provide accurate, step-by-step answers that improve concept clarity, build a strong foundation for higher classes, and boost confidence for school exams and Olympiad preparation.",
      },
    ],
  },

  // Classes 7–10 will follow the same structure
  // You can fill them in later
  "7": {
    heroHeading: "Class 7 CBSE Courses & Online Olympiad Coaching – Learn, Practice And Grow",

    sectionIntro: {
      title: "Build Concepts, Boost Scores, Stay Ahead",
      description: "Class 7 is a crucial academic stage where concepts become more detailed and competitive preparation begins. Our CBSE course for Class 7, along with expert Olympiad exam coaching, helps students master fundamentals, improve problem-solving skills, and achieve excellence in school and competitive exams.",
    },

    accordionSections: [
      {
        title: "Why Is Class 7 Important for Academic Success?",
        description: "The CBSE 7th class curriculum introduces advanced topics that form the base for higher classes. A structured approach at this stage helps students:",
        bullets: [
          "Understand concepts with clarity",
          "Score higher in school examinations",
          "Develop logical and analytical thinking",
          "Prepare confidently for Class 7 Olympiad exams",
        ],
        subsections: [
          {
            description: "Our program is fully aligned with the latest CBSE Class 7 syllabus, ensuring complete academic coverage.",
          }
        ]
      },
      {
        title: "Complete CBSE Course for Class 7",
        description: "Our CBSE course for Class 7 follows NCERT guidelines and covers all core subjects:",
        bullets: [
          "Mathematics – Algebra, Geometry, Integers, Data Handling",
          "Science – Physics, Chemistry, and Biology concepts",
          "English – Grammar, comprehension, writing skills",
          "Social Science – History, Geography, and Civics",
        ],
        subsections: [
          {
            description: "Each subject is taught through interactive lessons, regular assessments, and concept-based practice to strengthen fundamentals across the CBSE 7th class curriculum.",
          }
        ]
      },
      {
        title: "Olympiad Exam Coaching for Class 7",
        description: "Our specialized Olympiad exam coaching for Class 7 prepares students for national and international competitive exams. The program focuses on:",
        bullets: [
          "Advanced problem-solving techniques",
          "Logical reasoning and mental ability",
          "Topic-wise and full-length Olympiad tests",
          "Exam strategies and time management",
        ],
        subsections: [
          {
            description: "This structured approach makes Class 7 Olympiad preparation effective and stress-free.",
          }
        ]
      },
      {
        title: "Foundation Course for Class 7",
        description: "Our Foundation Course for Class 7 bridges the gap between school learning and competitive exams. It strengthens conceptual understanding while introducing higher-order thinking skills essential for Olympiads and future entrance exams.",
        bullets: [
          "CBSE-aligned academic learning",
          "Olympiad-level practice questions",
          "Continuous performance tracking",
          "Expert mentoring and guidance",
        ],
      },
      {
        title: "Key Benefits of Our Class 7 Program",
        bullets: [
          "Fully aligned with CBSE Class 7 syllabus",
          "Expert faculty for academics and Olympiad coaching",
          "Interactive learning with live and recorded sessions",
          "Regular mock tests and detailed performance analysis",
          "Confidence building for school exams and Olympiads",
        ],
      },
      {
        title: "Who Should Join This Program?",
        bullets: [
          "Students aiming to excel in CBSE 7th class exams",
          "Learners preparing for the Olympiad exam for Class 7",
          "Parents looking for a structured Foundation Course for Class 7",
          "Students who want strong basics and competitive readiness",
        ],
      },
      {
        title: "Enroll Today – Build a Strong Academic Future",
        description: "Give your child the right academic advantage with our CBSE course for Class 7 and expert Olympiad exam coaching. Build strong concepts today and boost scores for a successful tomorrow.",
        bullets: [
          "Learn with clarity",
          "Practice with confidence",
          "Excel in every exam",
        ],
      },
    ],

    faqs: [
      {
        q: "What kind of English grammar syllabus is there in Class 7 CBSE?",
        a: "The English grammar syllabus for CBSE Class 7 focuses on strengthening language accuracy, comprehension, and writing skills. As per the CBSE Class 7 syllabus, students learn parts of speech, tenses, active and passive voice, direct and indirect speech, articles and determiners, subject–verb agreement, sentence formation, reading comprehension, and paragraph writing. A strong grip on grammar helps students score better in exams and perform confidently in CBSE 7th class assessments and Olympiad-level English tests.",
      },
      {
        q: "What is the CBSE syllabus for Class 7?",
        a: "The CBSE course for Class 7 is designed to deepen conceptual understanding across subjects. The syllabus includes Mathematics (Integers, Fractions and Decimals, Algebra, Geometry, Data Handling), Science (Physics, Chemistry, Biology fundamentals), English (Grammar, literature, writing skills), Social Science (History, Geography, Civics), and a second language such as Hindi or a regional language. The CBSE 7th class syllabus builds a strong academic base and prepares students for competitive exams like the Olympiad exam for Class 7.",
      },
      {
        q: "Is there any competitive exam for Class 7?",
        a: "Yes, Class 7 students can appear for several competitive exams that enhance logical thinking and academic excellence. These include Mathematics Olympiad, Science Olympiad, English Olympiad, Logical Reasoning Olympiad, and talent search or scholarship exams. Participating in a Class 7 Olympiad helps students develop problem-solving skills, confidence, and early competitive exposure.",
      },
      {
        q: "Which Olympiad is best for Class 7?",
        a: "The best Olympiad exam for Class 7 depends on a student's interest and strengths. Maths Olympiad is ideal for students strong in numbers and logic, Science Olympiad suits curious learners interested in concepts and experiments, and English Olympiad helps improve grammar, comprehension, and vocabulary. Many students enroll in a Foundation Course for Class 7 that combines school learning with structured Olympiad preparation for balanced growth.",
      },
      {
        q: "What is the syllabus for Class 7 Maths Olympiad?",
        a: "The Class 7 Maths Olympiad syllabus is based on the CBSE Class 7 syllabus but with a higher level of difficulty. It includes integers and rational numbers, fractions and decimals, algebraic expressions and simple equations, lines and angles, triangles and their properties, mensuration (perimeter and area), data handling, basic probability, logical reasoning, and mental ability. The Olympiad exam for Class 7 focuses on application-based and analytical questions, and structured preparation helps students master these topics effectively.",
      },
    ],

    faqSchema: [
      {
        question: "What kind of English grammar syllabus is there in Class 7 CBSE?",
        answer: "The English grammar syllabus for CBSE Class 7 focuses on strengthening language accuracy, comprehension, and writing skills. As per the CBSE Class 7 syllabus, students learn parts of speech, tenses, active and passive voice, direct and indirect speech, articles and determiners, subject–verb agreement, sentence formation, reading comprehension, and paragraph writing. A strong grip on grammar helps students score better in exams and perform confidently in CBSE 7th class assessments and Olympiad-level English tests.",
      },
      {
        question: "What is the CBSE syllabus for Class 7?",
        answer: "The CBSE course for Class 7 is designed to deepen conceptual understanding across subjects. The syllabus includes Mathematics (Integers, Fractions and Decimals, Algebra, Geometry, Data Handling), Science (Physics, Chemistry, Biology fundamentals), English (Grammar, literature, writing skills), Social Science (History, Geography, Civics), and a second language such as Hindi or a regional language. The CBSE 7th class syllabus builds a strong academic base and prepares students for competitive exams like the Olympiad exam for Class 7.",
      },
      {
        question: "Is there any competitive exam for Class 7?",
        answer: "Yes, Class 7 students can appear for several competitive exams that enhance logical thinking and academic excellence. These include Mathematics Olympiad, Science Olympiad, English Olympiad, Logical Reasoning Olympiad, and talent search or scholarship exams. Participating in a Class 7 Olympiad helps students develop problem-solving skills, confidence, and early competitive exposure.",
      },
      {
        question: "Which Olympiad is best for Class 7?",
        answer: "The best Olympiad exam for Class 7 depends on a student's interest and strengths. Maths Olympiad is ideal for students strong in numbers and logic, Science Olympiad suits curious learners interested in concepts and experiments, and English Olympiad helps improve grammar, comprehension, and vocabulary. Many students enroll in a Foundation Course for Class 7 that combines school learning with structured Olympiad preparation for balanced growth.",
      },
      {
        question: "What is the syllabus for Class 7 Maths Olympiad?",
        answer: "The Class 7 Maths Olympiad syllabus is based on the CBSE Class 7 syllabus but with a higher level of difficulty. It includes integers and rational numbers, fractions and decimals, algebraic expressions and simple equations, lines and angles, triangles and their properties, mensuration (perimeter and area), data handling, basic probability, logical reasoning, and mental ability. The Olympiad exam for Class 7 focuses on application-based and analytical questions, and structured preparation helps students master these topics effectively.",
      },
    ],
  },
  "8": {
    heroHeading: "Class 8 CBSE Courses & Online Olympiad Coaching – Learn, Practice And Grow",

    sectionIntro: {
      title: "Build a Strong Foundation for Class 9, 10 & Beyond",
      description: "Class 8 is a crucial stage in a student's academic journey. Concepts introduced at this level form the base for Class 9, 10, and competitive exams ahead. Our CBSE course for Class 8 is carefully designed to strengthen fundamentals, improve conceptual clarity, and prepare students for both school exams and Olympiad exams for Class 8. With expert teachers, interactive learning, and structured assessments, we help students learn smarter—not harder.",
    },

    accordionSections: [
      {
        title: "Complete CBSE 8th Class Learning Program",
        description: "Our program strictly follows the latest CBSE 8th class syllabus and NCERT guidelines, ensuring students stay aligned with school requirements while gaining an academic edge. Subjects Covered:",
        bullets: [
          "Mathematics",
          "Science",
          "Social Science (History, Civics & Geography)",
          "English",
        ],
        subsections: [
          {
            description: "Students also get access to NCERT solutions for Class 8 SST, Maths, and Science with step-by-step explanations for easy understanding.",
          }
        ]
      },
      {
        title: "Olympiad Exam for Class 8 – Early Competitive Edge",
        description: "Along with the school curriculum, we offer focused preparation for Olympiad exams for Class 8, helping students build logical thinking, problem-solving skills, and exam confidence. Olympiad Preparation Includes:",
        bullets: [
          "Concept-based Olympiad questions",
          "Weekly practice worksheets",
          "Mock tests & performance analysis",
          "Special focus on Maths & Science Olympiads",
        ],
        subsections: [
          {
            description: "Early Olympiad exposure helps students develop analytical skills and prepares them for future competitive exams.",
          }
        ]
      },
      {
        title: "Best Online Coaching for Class 8 CBSE",
        description: "Our platform combines technology with expert teaching to deliver an engaging and effective learning experience. Why Parents Trust Our Online Coaching:",
        bullets: [
          "Live & recorded classes",
          "Doubt-solving sessions",
          "Personalized progress tracking",
          "Child-friendly yet exam-focused approach",
        ],
        subsections: [
          {
            description: "Whether you're searching for online coaching for Class 8 or flexible learning from home, our program fits perfectly.",
          }
        ]
      },
      {
        title: "Online & Local Support – CBSE Classes Near Me",
        description: "Parents often search for CBSE classes near me that offer quality teaching and trusted results. Our hybrid learning model ensures students get the benefits of online learning with structured academic support—no matter where they are.",
      },
      {
        title: "Why Choose Our CBSE Course for Class 8?",
        bullets: [
          "100% CBSE & NCERT aligned curriculum",
          "Expert faculty for CBSE & Olympiad preparation",
          "Detailed NCERT solutions for Class 8 SST & other subjects",
          "Regular tests, reports & parent updates",
          "Focus on concept clarity, not rote learning",
        ],
      },
      {
        title: "Enroll Today – Build a Strong Academic Foundation",
        description: "Give your child the right guidance at the right time. Enroll now in our CBSE course for Class 8 and ensure complete preparation for school exams and Olympiad exams for Class 8.",
      },
    ],

    faqs: [
      {
        q: "How to prepare for Olympiad exams in Class 8?",
        a: "To get ready for Olympiad exams in Class 8, students should first build a clear understanding of the CBSE 8th class syllabus and NCERT books. Regular practice of advanced questions, reasoning, and problem-solving is important. Selecting the best online coaching for Class 8 CBSE provides students with expert guidance, organized study plans, practice tests, and feedback—all of which are crucial for achieving Olympiad success.",
      },
      {
        q: "How to apply for the Olympiad exam for Class 8?",
        a: "Students can apply for Olympiad exams for Class 8 either through their school or directly via the official Olympiad organization's website. Most schools registered with Olympiad bodies facilitate the application process. Parents can also enroll their child through trusted platforms offering online coaching for Class 8, which often guide students with registration, exam schedules, and preparation support.",
      },
      {
        q: "Does CBSE have a public exam for the 8th class?",
        a: "No, CBSE does not conduct a centralized public board exam for the CBSE 8th class. Assessments are conducted internally by schools based on CBSE guidelines. However, many parents search for CBSE classes near me or online learning platforms to ensure their child performs well in school exams and gains a strong foundation for higher classes.",
      },
      {
        q: "How many subjects are there in the 8th class of CBSE?",
        a: "In Class 8 CBSE, students typically study five main subjects: Mathematics, Science, Social Science (History, Geography & Civics), English, and Hindi. To support learning, students should regularly practice NCERT-based materials, including detailed NCERT solutions for Class 8 SST, Maths, and Science.",
      },
      {
        q: "Which type of questions are asked in the Olympiad exam?",
        a: "Olympiad exams mainly focus on concept-based, logical, and application-oriented questions rather than direct textbook questions. The exam tests analytical thinking, reasoning ability, and problem-solving skills. Students preparing through online coaching for Class 8 and structured Olympiad programs gain exposure to advanced question patterns, helping them perform confidently in competitive exams.",
      },
    ],

    faqSchema: [
      {
        question: "How to prepare for Olympiad exams in Class 8?",
        answer: "To get ready for Olympiad exams in Class 8, students should first build a clear understanding of the CBSE 8th class syllabus and NCERT books. Regular practice of advanced questions, reasoning, and problem-solving is important. Selecting the best online coaching for Class 8 CBSE provides students with expert guidance, organized study plans, practice tests, and feedback—all of which are crucial for achieving Olympiad success.",
      },
      {
        question: "How to apply for the Olympiad exam for Class 8?",
        answer: "Students can apply for Olympiad exams for Class 8 either through their school or directly via the official Olympiad organization's website. Most schools registered with Olympiad bodies facilitate the application process. Parents can also enroll their child through trusted platforms offering online coaching for Class 8, which often guide students with registration, exam schedules, and preparation support.",
      },
      {
        question: "Does CBSE have a public exam for the 8th class?",
        answer: "No, CBSE does not conduct a centralized public board exam for the CBSE 8th class. Assessments are conducted internally by schools based on CBSE guidelines. However, many parents search for CBSE classes near me or online learning platforms to ensure their child performs well in school exams and gains a strong foundation for higher classes.",
      },
      {
        question: "How many subjects are there in the 8th class of CBSE?",
        answer: "In Class 8 CBSE, students typically study five main subjects: Mathematics, Science, Social Science (History, Geography & Civics), English, and Hindi. To support learning, students should regularly practice NCERT-based materials, including detailed NCERT solutions for Class 8 SST, Maths, and Science.",
      },
      {
        question: "Which type of questions are asked in the Olympiad exam?",
        answer: "Olympiad exams mainly focus on concept-based, logical, and application-oriented questions rather than direct textbook questions. The exam tests analytical thinking, reasoning ability, and problem-solving skills. Students preparing through online coaching for Class 8 and structured Olympiad programs gain exposure to advanced question patterns, helping them perform confidently in competitive exams.",
      },
    ],
  },
    "9": {
    heroHeading: "Class 9 CBSE Courses & Online Olympiad Coaching – Learn, Practice And Grow",

    sectionIntro: {
      title: "Build Strong Fundamentals for Board Exams & Beyond",
      description: "Build strong fundamentals, sharpen your problem-solving skills, and prepare confidently for school exams and Olympiad exams with our CBSE Class 9 course, designed strictly in accordance with the latest CBSE Class 9 syllabus. This program helps students not only improve their academic performance but also excel in Olympiads for Class 9 and other competitive exams for the same grade.",
    },

    accordionSections: [
      {
        title: "Why CBSE Class 9 Is a Turning Point",
        description: "Class 9 is the foundation year for Class 10 boards and future competitive exams. The concepts introduced at this stage play a crucial role in long-term academic success. That is why our CBSE course for Class 9 focuses on:",
        bullets: [
          "Strong conceptual clarity",
          "Logical and analytical thinking",
          "Application-based learning",
          "Early Olympiad-level preparation",
        ],
      },
      {
        title: "CBSE Course for Class 9 – What Students Learn",
        description: "Our course strictly follows the CBSE Class 9 syllabus, ensuring students learn precisely what is required for school exams. Subjects Covered:",
        bullets: [
          "Mathematics – Algebra, Geometry, Statistics",
          "Science – Physics, Chemistry, and Biology",
        ],
        subsections: [
          {
            description: "Learning Approach:",
            bullets: [
              "Chapter-wise teaching aligned with CBSE",
              "NCERT-based explanations",
              "Step-by-step problem-solving methods",
              "Regular revision and practice tests",
            ],
          }
        ]
      },
      {
        title: "Olympiad Exam for Class 9 – Think Beyond Textbooks",
        description: "Olympiads for Class 9 are designed to test a student's depth of understanding and problem-solving ability. Our Olympiad exam preparation is integrated with CBSE learning to ensure balance without academic pressure. Olympiad Preparation Includes:",
        bullets: [
          "Advanced problem-solving techniques",
          "Higher Order Thinking Skills (HOTS) questions",
          "Olympiad-style worksheets and assessments",
          "Guidance on selecting the right Olympiad books for Class 9",
        ],
        subsections: [
          {
            description: "This approach helps students perform well in both school exams and Olympiad competitions.",
          }
        ]
      },
      {
        title: "Competitive Exams for Class 9 – Build an Early Advantage",
        description: "Early exposure to competitive exams for Class 9 helps students:",
        bullets: [
          "Develop a strong exam temperament",
          "Improve speed and accuracy",
          "Build long-term academic confidence",
        ],
        subsections: [
          {
            description: "Our mentors gradually transition students from CBSE-level questions to Olympiad-level thinking.",
          }
        ]
      },
      {
        title: "What Makes Our CBSE Class 9 Program Effective",
        bullets: [
          "Live interactive online classes",
          "Regular doubt-clearing sessions",
          "Personal mentor guidance",
          "Continuous performance tracking",
          "Parent progress updates",
        ],
        subsections: [
          {
            description: "Strong fundamentals in CBSE Class 9 lead to confident board exam preparation in the future.",
          }
        ]
      },
      {
        title: "For Parents: Why Choose This Course?",
        bullets: [
          "Fully aligned with the CBSE syllabus",
          "Balanced focus on marks and skill development",
          "Structured Olympiad preparation",
          "Reduced exam stress through concept clarity",
        ],
        subsections: [
          {
            description: "Our teaching approach prioritizes understanding over rote learning.",
          }
        ]
      },
      {
        title: "Start CBSE Class 9 Learning Today",
        description: "Whether the goal is improved school performance, Olympiad exams for Class 9, or intense preparation for Class 10 boards — this CBSE Class 9 course provides structured learning, expert guidance, and measurable results.",
        bullets: [
          "Improved school performance",
          "Olympiad exams for Class 9",
          "Intense preparation for Class 10 boards",
        ],
      },
    ],

    faqs: [
      {
        q: "How many books are there in Class 9 CBSE?",
        a: "In CBSE Class 9, students usually study NCERT textbooks prescribed by the board. The number of books depends on the subjects chosen, but commonly includes: Mathematics – 1 NCERT book, Science – 1 NCERT book (Physics, Chemistry, Biology combined), English – 2 books (Beehive and Moments), Hindi – 2 books (as per Course A or Course B), Social Science – 4 books (History, Geography, Political Science, Economics). For Olympiads in Class 9, students often refer to additional Class 9 Olympiad books to practice advanced, application-based questions.",
      },
      {
        q: "How to fill out the registration form for Class 9 CBSE?",
        a: "There is no direct public registration process for CBSE Class 9. The CBSE-affiliated school manages registration. The general process includes: admission confirmation in a CBSE school, submission of required documents, and the school completes the registration on the CBSE portal. Following a structured CBSE course for Class 9 ensures students stay aligned with the CBSE Class 9 syllabus throughout the academic year.",
      },
      {
        q: "What is the syllabus of Class 9 CBSE?",
        a: "The CBSE Class 9 syllabus is designed to strengthen fundamentals and prepare students for higher classes and competitive exams. Key subjects include: Mathematics (Number Systems, Algebra, Geometry, Statistics), Science (Physics, Chemistry, Biology fundamentals), Social Science (History, Geography, Civics, Economics), and Languages (English and Hindi). A well-designed CBSE course for Class 9 covers the syllabus chapter-wise while also preparing students for competitive exams for Class 9 and Olympiads.",
      },
      {
        q: "What are the different Maths Olympiad exams for Class 9?",
        a: "Popular Maths Olympiad exams for Class 9 include: International Mathematics Olympiad (SOF), Indian Olympiad Qualifier in Mathematics (IOQM), SilverZone Maths Olympiad, and National Level Science Talent Search Exam (NSTSE). These Olympiad exams for Class 9 test logical reasoning and problem-solving skills using advanced concepts beyond the textbook.",
      },
      {
        q: "How to prepare for Olympiad exams in Class 9?",
        a: "Preparation for an Olympiad exam for Class 9 should begin with a strong understanding of CBSE Class 9 fundamentals. Practical preparation steps include: thoroughly studying the CBSE Class 9 syllabus, focusing on conceptual understanding, regular practice of maths Olympiad questions for Class 9, using appropriate Olympiad books for Class 9, and solving previous years' papers and mock tests. Integrating Olympiad preparation with a structured CBSE course for Class 9 helps students manage school exams and competitive preparation effectively.",
      },
    ],

    faqSchema: [
      {
        question: "How many books are there in Class 9 CBSE?",
        answer: "In CBSE Class 9, students usually study NCERT textbooks prescribed by the board. The number of books depends on the subjects chosen, but commonly includes: Mathematics – 1 NCERT book, Science – 1 NCERT book (Physics, Chemistry, Biology combined), English – 2 books (Beehive and Moments), Hindi – 2 books (as per Course A or Course B), Social Science – 4 books (History, Geography, Political Science, Economics). For Olympiads in Class 9, students often refer to additional Class 9 Olympiad books to practice advanced, application-based questions.",
      },
      {
        question: "How to fill out the registration form for Class 9 CBSE?",
        answer: "There is no direct public registration process for CBSE Class 9. The CBSE-affiliated school manages registration. The general process includes: admission confirmation in a CBSE school, submission of required documents, and the school completes the registration on the CBSE portal. Following a structured CBSE course for Class 9 ensures students stay aligned with the CBSE Class 9 syllabus throughout the academic year.",
      },
      {
        question: "What is the syllabus of Class 9 CBSE?",
        answer: "The CBSE Class 9 syllabus is designed to strengthen fundamentals and prepare students for higher classes and competitive exams. Key subjects include: Mathematics (Number Systems, Algebra, Geometry, Statistics), Science (Physics, Chemistry, Biology fundamentals), Social Science (History, Geography, Civics, Economics), and Languages (English and Hindi). A well-designed CBSE course for Class 9 covers the syllabus chapter-wise while also preparing students for competitive exams for Class 9 and Olympiads.",
      },
      {
        question: "What are the different Maths Olympiad exams for Class 9?",
        answer: "Popular Maths Olympiad exams for Class 9 include: International Mathematics Olympiad (SOF), Indian Olympiad Qualifier in Mathematics (IOQM), SilverZone Maths Olympiad, and National Level Science Talent Search Exam (NSTSE). These Olympiad exams for Class 9 test logical reasoning and problem-solving skills using advanced concepts beyond the textbook.",
      },
      {
        question: "How to prepare for Olympiad exams in Class 9?",
        answer: "Preparation for an Olympiad exam for Class 9 should begin with a strong understanding of CBSE Class 9 fundamentals. Practical preparation steps include: thoroughly studying the CBSE Class 9 syllabus, focusing on conceptual understanding, regular practice of maths Olympiad questions for Class 9, using appropriate Olympiad books for Class 9, and solving previous years' papers and mock tests. Integrating Olympiad preparation with a structured CBSE course for Class 9 helps students manage school exams and competitive preparation effectively.",
      },
    ],
  },
    "10": {
    heroHeading: "Class 10 CBSE Courses & Online Olympiad Coaching – Learn, Practice And Grow",

    sectionIntro: {
      title: "Master Olympiads for Class 10 with Concept-Focused Learning",
      description: "Prepare confidently for Olympiads for Class 10 with a structured, result-oriented learning program designed specially for CBSE Class 10 students. Our Olympiad preparation courses help students strengthen concepts, improve logical thinking, and perform at the highest level in competitive exams. Whether your goal is academic excellence, national-level ranking, or future competitive readiness, our expert-designed curriculum gives you a clear edge.",
    },

    accordionSections: [
      {
        title: "Why Olympiad Preparation Matters for CBSE Class 10",
        description: "Olympiad exams for Class 10 go beyond textbook learning. They test:",
        bullets: [
          "Deep conceptual clarity",
          "Logical and analytical thinking",
          "Speed and accuracy under exam pressure",
        ],
        subsections: [
          {
            description: "A strong Olympiad foundation not only boosts exam performance but also improves results in CBSE Class 10 board exams and future competitive exams like JEE, NEET, and NTSE.",
          }
        ]
      },
      {
        title: "What Our Olympiad Course for Class 10 Includes",
        subsections: [
          {
            description: "Concept-Driven Learning (CBSE Aligned) — Our syllabus is fully aligned with CBSE Class 10, ensuring students prepare for school exams while mastering Olympiad-level concepts.",
          },
          {
            description: "Expert-Curated Study Material:",
            bullets: [
              "Specially designed Olympiad books for Class 10",
              "Topic-wise practice sheets and revision notes",
              "Shortcut methods and advanced problem-solving strategies",
            ],
          },
          {
            description: "Maths Olympiad Focus:",
            bullets: [
              "Daily practice of maths Olympiad questions for Class 10",
              "Higher-order thinking and reasoning problems",
              "Time-bound practice to improve speed and accuracy",
            ],
          },
        ]
      },
      {
        title: "Practice with Real Olympiad Exam Papers",
        description: "To ensure exam readiness, students get:",
        bullets: [
          "Previous year Olympiad exam paper for Class 10",
          "Full-length mock tests based on the latest exam patterns",
          "Detailed performance analysis after every test",
        ],
        subsections: [
          {
            description: "This approach helps students understand real exam difficulty and improves confidence before the final Olympiad.",
          }
        ]
      },
      {
        title: "Important Olympiads and Exams for Class 10 We Cover",
        description: "Our preparation program supports all major important Olympiads and exams for Class 10, including:",
        bullets: [
          "Mathematics Olympiad",
          "Science Olympiad",
          "National & International Olympiad exams",
          "School-level and competitive Olympiad exams",
        ],
        subsections: [
          {
            description: "Students learn exam-specific strategies while maintaining a strong academic base.",
          }
        ]
      },
      {
        title: "Personalised Learning & Expert Mentorship",
        bullets: [
          "Small batch or personalised online classes",
          "Doubt-solving sessions with Olympiad experts",
          "Performance tracking for students and parents",
        ],
        subsections: [
          {
            description: "Each student follows a customised learning path based on strengths and improvement areas.",
          }
        ]
      },
      {
        title: "Who Should Join This Course?",
        description: "This course is ideal for:",
        bullets: [
          "CBSE Class 10 students aiming for Olympiad ranks",
          "Students who want strong conceptual clarity in Maths & Science",
          "Learners preparing for future competitive exams",
          "Parents looking for structured Olympiad guidance for their child",
        ],
      },
      {
        title: "Start Your Olympiad Journey Today",
        description: "Build confidence, sharpen concepts, and excel in Olympiads for Class 10 with expert-led preparation.",
        bullets: [
          "Enrol now in CBSE Class 10 Olympiad Exam Preparation Courses",
          "Get access to live classes, Olympiad books, mock tests, and expert mentorship",
        ],
      },
    ],

    faqs: [
      {
        q: "How to prepare for Olympiad exams in Class 10?",
        a: "To prepare effectively for Olympiads for Class 10, students should start with strong CBSE Class 10 concept clarity. Follow a structured approach: understand NCERT fundamentals before moving to advanced topics, practice daily with maths Olympiad questions for Class 10 and higher-order thinking problems, use well-structured Olympiad books for Class 10 for theory and practice, solve the previous year's Olympiad exam paper for Class 10 to understand exam patterns, and take regular mock tests and analyse mistakes. Consistent practice, expert guidance, and conceptual learning are the keys to success in Olympiad exams for Class 10.",
      },
      {
        q: "Which Olympiad is best for Class 10?",
        a: "There is no single best Olympiad, as it depends on the student's interest and subject strength. However, some of the important Olympiads and exams for Class 10 include Mathematics Olympiad, Science Olympiad, and national and international Olympiad exams conducted by reputed bodies. For students of CBSE Class 10, choosing Olympiads aligned with the CBSE syllabus helps in managing school studies and Olympiad preparation together.",
      },
      {
        q: "What is CBSE NIC in Class 10?",
        a: "CBSE NIC refers to the National Informatics Centre (NIC) platform that supports CBSE's digital infrastructure. For CBSE Class 10 students, CBSE NIC is commonly associated with online academic resources, examination-related information, and digital access to CBSE notices and services. While CBSE NIC is not an Olympiad, it helps students stay updated with the CBSE academic and examination systems.",
      },
      {
        q: "What is an Olympiad exam?",
        a: "An Olympiad exam is a competitive exam designed to test a student's conceptual understanding, logical reasoning, and problem-solving skills beyond regular school exams. Olympiad exams for Class 10 are curriculum-aligned but include higher-level questions that challenge students and prepare them for future competitive exams. Participating in Olympiads for Class 10 helps students gain confidence, national-level exposure, and a strong academic foundation.",
      },
      {
        q: "What is the Science Olympiad Foundation?",
        a: "The Science Olympiad Foundation (SOF) is a well-known educational organisation that conducts Olympiad exams for Class 10 and other classes at national and international levels. SOF Olympiads focus on concept-based learning, application-oriented questions, and logical and analytical reasoning. Many of the important Olympiads and exams for Class 10 are conducted under SOF, making it a popular choice among CBSE Class 10 students.",
      },
    ],

    faqSchema: [
      {
        question: "How to prepare for Olympiad exams in Class 10?",
        answer: "To prepare effectively for Olympiads for Class 10, students should start with strong CBSE Class 10 concept clarity. Follow a structured approach: understand NCERT fundamentals before moving to advanced topics, practice daily with maths Olympiad questions for Class 10 and higher-order thinking problems, use well-structured Olympiad books for Class 10 for theory and practice, solve the previous year's Olympiad exam paper for Class 10 to understand exam patterns, and take regular mock tests and analyse mistakes. Consistent practice, expert guidance, and conceptual learning are the keys to success in Olympiad exams for Class 10.",
      },
      {
        question: "Which Olympiad is best for Class 10?",
        answer: "There is no single best Olympiad, as it depends on the student's interest and subject strength. However, some of the important Olympiads and exams for Class 10 include Mathematics Olympiad, Science Olympiad, and national and international Olympiad exams conducted by reputed bodies. For students of CBSE Class 10, choosing Olympiads aligned with the CBSE syllabus helps in managing school studies and Olympiad preparation together.",
      },
      {
        question: "What is CBSE NIC in Class 10?",
        answer: "CBSE NIC refers to the National Informatics Centre (NIC) platform that supports CBSE's digital infrastructure. For CBSE Class 10 students, CBSE NIC is commonly associated with online academic resources, examination-related information, and digital access to CBSE notices and services. While CBSE NIC is not an Olympiad, it helps students stay updated with the CBSE academic and examination systems.",
      },
      {
        question: "What is an Olympiad exam?",
        answer: "An Olympiad exam is a competitive exam designed to test a student's conceptual understanding, logical reasoning, and problem-solving skills beyond regular school exams. Olympiad exams for Class 10 are curriculum-aligned but include higher-level questions that challenge students and prepare them for future competitive exams. Participating in Olympiads for Class 10 helps students gain confidence, national-level exposure, and a strong academic foundation.",
      },
      {
        question: "What is the Science Olympiad Foundation?",
        answer: "The Science Olympiad Foundation (SOF) is a well-known educational organisation that conducts Olympiad exams for Class 10 and other classes at national and international levels. SOF Olympiads focus on concept-based learning, application-oriented questions, and logical and analytical reasoning. Many of the important Olympiads and exams for Class 10 are conducted under SOF, making it a popular choice among CBSE Class 10 students.",
      },
    ],
  },
};

export function getClassSeoData(classNumber: string) {
  return CLASSES_SEO_DATA[classNumber] || CLASSES_SEO_DATA["6"];
}