import { 
  Calculator,
  PenTool,
  Beaker,
  Globe,
  Code,
} from 'lucide-react';

// Hero stats - same for all classes
const COMMON_HERO_STATS = [
  { value: "92%+", label: "Concept Clarity Improvement" },
  { value: "85%", label: "Students Score Better in School Exams" },
  { value: "3×", label: "Faster Learning with Interactive Classes" },
  { value: "10,000+", label: "Practice Questions Solved" },
];

// Class-specific content
export const CLASS_LANDING_DATA = {
  "6": {
    hero: {
      tagline: "Build Strong Foundations for Future Success",
      description: "Start your child's academic journey right with expert-led classes that make learning fun and effective.",
      stats: COMMON_HERO_STATS,
    },
    faqs: [
      {
        q: "Is Class 6 too early to start coding?",
        a: "Not at all! Class 6 is the perfect age to introduce coding. We use visual programming (Scratch) and simple logic building that makes it fun and easy to understand. Students love creating games and animations while learning computational thinking."
      },
      {
        q: "How is the Class 6 syllabus covered?",
        a: "We follow the CBSE curriculum comprehensively. Each subject is broken into engaging modules with daily practice, weekly tests, and doubt-clearing sessions. Our teachers ensure every concept is crystal clear before moving forward."
      },
      {
        q: "Will my child get personal attention in online classes?",
        a: "Yes! Our batch sizes are limited to 15-20 students maximum. Teachers interact with each student, track their progress through our dashboard, and provide personalized feedback. Plus, 24×7 doubt support ensures no question goes unanswered."
      },
      {
        q: "What if my child misses a class?",
        a: "All classes are recorded and available for 48 hours. Students can rewatch anytime. We also provide class notes and assignments so your child never falls behind."
      },
      {
        q: "How do I track my child's progress?",
        a: "Parents get access to our exclusive dashboard showing daily attendance, test scores, homework completion, and teacher remarks. You'll receive weekly progress reports via WhatsApp as well."
      },
      {
        q: "Need more clarity? Book a session with our expert.",
        a: "Still have questions? Our academic counselors are here to help! Click below to schedule a free 15-minute consultation call.",
        cta: true
      }
    ],
  },
  "7": {
    hero: {
      tagline: "Master Complex Concepts with Confidence",
      description: "Class 7 is a crucial academic stage where concepts become more detailed and competitive preparation begins. Our CBSE course for Class 7, along with expert Olympiad exam coaching, helps students master fundamentals, improve problem-solving skills, and achieve excellence in school and competitive exams.",
      stats: COMMON_HERO_STATS,
    },
    faqs: [
      {
        q: "Why is Class 7 considered a difficult year?",
        a: "Class 7 introduces abstract concepts in Maths (algebra, geometry) and Science (physics, chemistry basics). Students often struggle because traditional teaching doesn't make these concepts relatable. Our interactive approach uses real-life examples and visual learning to make it easy."
      },
      {
        q: "How does coding help with school subjects?",
        a: "Coding teaches logical thinking and problem-solving — skills that directly improve performance in Maths and Science. Students who learn Python in Class 7 find algebra and data handling much easier to grasp."
      },
      {
        q: "Can my child join mid-session?",
        a: "Yes! We provide catch-up sessions and recorded classes of previous topics. Our teachers ensure new students are brought up to speed quickly without feeling overwhelmed."
      },
      {
        q: "What makes your teaching different from school?",
        a: "We use interactive whiteboards, quizzes, real-world examples, and gamification. Every concept is taught in small, digestible chunks with immediate practice. Students actually enjoy learning instead of just memorizing."
      },
      {
        q: "How do you prepare students for exams?",
        a: "We conduct weekly chapter tests, monthly comprehensive exams, and provide extensive revision material. Our question bank has 10,000+ practice problems covering all difficulty levels. Students also get exam strategy sessions before finals."
      },
      {
        q: "Need more clarity? Book a session with our expert.",
        a: "Want to see our teaching methodology? Book a free demo class or speak with our academic counselor to understand how we can help your child excel.",
        cta: true
      }
    ],
  },
  "8": {
    hero: {
      tagline: "Prepare for Board Classes with Expert Guidance",
      description: "Class 8 is your foundation year for Class 9-10 boards. Get ahead with structured learning and personalized attention.",
      stats: COMMON_HERO_STATS,
    },
    faqs: [
      {
        q: "How does Class 8 prepare students for boards?",
        a: "Class 8 syllabus mirrors many Class 9-10 concepts. We teach with board exam perspective — detailed explanations, step-by-step problem solving, and proper answer-writing techniques. Students who excel in Class 8 find boards much easier."
      },
      {
        q: "Is coding mandatory in your Class 8 program?",
        a: "Coding is included in our Advanced and Elite plans. It's highly recommended because CBSE now includes coding in Class 9-10. Starting in Class 8 gives your child a significant advantage and builds crucial problem-solving skills."
      },
      {
        q: "How much time does my child need to dedicate daily?",
        a: "Live classes are 1-1.5 hours per subject (3-4 days/week). Homework takes 30-45 minutes daily. Total commitment is about 2-3 hours daily, which is manageable alongside school."
      },
      {
        q: "Do you provide study material and notes?",
        a: "Yes! Comprehensive notes, practice worksheets, reference materials, and revision guides are all included. Elite plan members also get premium notes with additional examples and shortcuts."
      },
      {
        q: "What if my child is weak in a particular subject?",
        a: "We identify weak areas through regular assessments. Teachers provide extra practice material and one-on-one doubt sessions. Our 24×7 support means students can ask questions anytime they're stuck."
      },
      {
        q: "Need more clarity? Book a session with our expert.",
        a: "Let's discuss your child's specific needs! Book a free consultation with our academic expert to create a personalized learning plan.",
        cta: true
      }
    ],
  },
  "9": {
    hero: {
      tagline: "Board Exam Excellence Starts Here",
      description: "Class 9 sets the foundation for your board exams. Master every concept with India's most effective online coaching program.",
      stats: COMMON_HERO_STATS,
    },
    faqs: [
      {
        q: "How do you ensure Class 9 board preparation?",
        a: "We follow CBSE board pattern strictly. Every lesson includes NCERT examples, board-style questions, and previous years' papers analysis. Teachers emphasize answer-writing skills and mark-scoring techniques from day one."
      },
      {
        q: "Is Class 9 syllabus completely covered?",
        a: "Yes, 100%! We complete the syllabus 2 months before finals, leaving ample time for revision, mock tests, and doubt clearing. Our structured timeline ensures no chapter is rushed."
      },
      {
        q: "How are doubts handled for Class 9 students?",
        a: "Multiple channels: (1) Ask during live class, (2) 24×7 WhatsApp doubt support, (3) Weekly dedicated doubt-clearing sessions, (4) One-on-one teacher sessions if needed. No doubt goes unresolved."
      },
      {
        q: "Do you provide Olympiad preparation?",
        a: "Yes! We integrate Olympiad-level questions in our regular practice. Students also get access to additional Olympiad prep material and mock tests for NSO, IMO, and other competitions."
      },
      {
        q: "What technology/devices are needed?",
        a: "Any laptop, tablet, or smartphone with stable internet. We recommend laptop/tablet for better screen size. Our platform works on all devices and doesn't require high-end specs."
      },
      {
        q: "Need more clarity? Book a session with our expert.",
        a: "Confused about which plan suits your child? Book a free strategy session with our Class 9 specialist to chart out the perfect learning path.",
        cta: true
      }
    ],
  },
  "10": {
    hero: {
      tagline: "Score 90%+ in Your Board Exams",
      description: "Final push for board excellence! Get expert coaching, unlimited practice, and proven strategies to ace Class 10 boards.",
      stats: COMMON_HERO_STATS,
    },
    faqs: [
      {
        q: "Can I join in the middle of the academic year?",
        a: "Yes! We provide recorded classes of completed chapters and personalized catch-up plans. Many of our 90%+ scorers joined mid-year. Our teachers ensure you're exam-ready regardless of when you start."
      },
      {
        q: "How many mock tests do you conduct?",
        a: "20+ full-length mock tests throughout the year, plus weekly chapter tests. All mocks follow exact board pattern with OMR sheets. Detailed performance analysis helps identify and fix weak areas."
      },
      {
        q: "Do you cover sample papers and previous years' questions?",
        a: "Absolutely! We solve 10 years of previous board papers, CBSE sample papers, and compartment papers. Teachers highlight frequently asked questions and common mistakes to avoid."
      },
      {
        q: "How do you handle exam stress and pressure?",
        a: "We conduct regular motivational sessions, exam strategy workshops, and time management training. Our counselors are available to help students manage stress. Parents also get guidance on supporting their child during boards."
      },
      {
        q: "What's your board exam success rate?",
        a: "95% of our students score 75%+, and 60% score 90%+. Our topper last year scored 98.4%. We focus on concept clarity and consistent practice — results follow naturally."
      },
      {
        q: "Need more clarity? Book a session with our expert.",
        a: "Board exams are crucial! Don't leave anything to chance. Book a free consultation to understand our proven board preparation strategy and success system.",
        cta: true
      }
    ],
  },
};

// Function to get data for specific class
export function getClassData(classNumber: string) {
  return CLASS_LANDING_DATA[classNumber as keyof typeof CLASS_LANDING_DATA] || CLASS_LANDING_DATA["6"];
}