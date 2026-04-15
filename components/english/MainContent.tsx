"use client";

import Link from "next/link";

export default function MainContent() {
  const sections = [
    {
      title: "English Essays & Writing Resources",
      items: [
        "10 Fun Writing Activities for Kids (Age 7+)",
        "15 Easy Essay Topics for School Students",
        "100 Daily Use English Words with Meanings (PDF)",
        "Simple English Sentences for Beginners",
        "100+ Words Starting with A to Z (Examples Included)",
        "12 Months Names in English (Spelling + Facts)",
        "Best Story Books for Kids to Improve English",
        "Letter Writing Format (Formal & Informal)",
        "Paragraph Writing Examples for Students",
        "Sample Paragraphs to Help Students Learn Writing",
        "Examples of Paragraphs for Student Practice",
        "Student-Friendly Paragraph Writing Samples",
        "Paragraph Examples Designed for Students",
        "Illustrative Paragraphs for Student Writers",
        "Paragraph Writing Tips for Academic Success"
      ],
    },
    {
      title: "Grammar Lessons",
      items: [
        "Grammar Learning Hub",
        "Parts of Speech Explained (Noun, Verb, Adjective, etc.)",
        "Tenses (Past, Present, Future with Examples)",
        "Active & Passive Voice",
        "Direct & Indirect Speech",
        "Articles (A, An, The)",
        "Sentence Formation Rules",
        "Creative Writing Prompts for Young Authors",
        "10 Essential Grammar Rules for Beginners",
        "How to Write a Book Review (Step-by-Step)",
        "Engaging Writing Exercises for ESL Learners",
        "Tips for Writing Captivating Introductions",
        "How to Structure an Argumentative Essay",
        "Fun Poetry Activities for Children",
        "Ideas for Creative Storytelling"
      ],
    },
    {
      title: "Vocabulary Building",
      items: [
        "100 Common Idioms in English With Meanings",
        "How to Use Punctuation Correctly",
        "Best Writing Apps for Students",
        "Guidelines for Effective Research Papers",
        "How to Write a Personal Statement",
        "Techniques to Improve Writing Clarity",
        "Sample Writing Exercises for Skill Development",
        "Writing Strategies for Non-Native Speakers",
        "Creative Ways to End an Essay",
        "Common Mistakes in English Writing",
        "Resources for Writing Skill Enhancement"
      ],
    },
    {
      title: "Reading Comprehension",
      items: [
        "How to Develop a Writing Habit",
        "Best Practices for Peer Review",
        "Understanding Different Writing Styles",
        "Interactive Writing Games for Students",
        "The Importance of Outlining Before Writing",
        "Creative Non-Fiction Writing Tips",
        "How to Write a Compelling Conclusion",
        "Elements of a Great Short Story",
        "Writing for Different Audiences",
        "How to Edit Your Own Work",
        "Incorporating Feedback into Your Writing",
        "Writing Prompts for Advanced Students",
        "Exploring Cultural Narratives in Writing",
        "Building Vocabulary Through Writing",
        "Techniques for Writing Dynamic Characters"
      ],
    },
    {
      title: "Writing Skills",
      items: [
        "The Art of Writing Compelling Dialogue",
        "How to Analyze Literature Effectively",
        "Strategies for Overcoming Writer's Block",
        "Crafting Memorable Character Arcs",
        "Exploring Themes in Fiction Writing",
        "Using Visual Aids to Enhance Writing",
        "The Role of Editing in the Writing Process",
        "How to Write for Online Platforms",
        "Understanding Narrative Voice",
        "Creative Methods for Brainstorming Ideas",
        "Tips for Writing Effective Book Reviews",
        "Developing a Unique Writing Style",
        "Narrative Techniques for Engaging Readers",
        "Writing Exercises to Spark Creativity",
        "Resources for Aspiring Authors"
      ],
    },
  ];


const slugify = (text:any) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");


  return (
    <div className="lg:col-span-3 space-y-10 text-left">
      {/* Intro Section */}
      <div className="max-w-4xl">
        <h2 className="text-2xl font-semibold mb-2">
          Build Strong English Skills That Actually Matter
        </h2>
        <p className="text-base text-gray-600 leading-relaxed">
          Unlock your potential with SkillSnap's English courses. From mastering grammar 
          to crafting compelling essays, we offer a comprehensive curriculum tailored 
          to your unique learning style. Whether you're aiming for academic excellence 
          or professional success, our interactive lessons and personalized feedback 
          will guide you every step of the way.
        </p>
        <p className="text-base text-gray-600 leading-relaxed mt-2">
          Join the SkillSnap community and embark on a transformative journey to master English. 
          Explore literary traditions, discover dialect nuances, and communicate effectively 
          with people from all walks of life. With flexible learning options and experienced 
          instructors, SkillSnap provides the tools and resources you need to succeed 
          in a globalized world.
        </p>
      </div>

      {/* Sections */}
      {sections.map((section, index) => (
        <div key={index}>
          <h3 className="font-semibold mb-3 text-gray-800 text-2xl">{section.title}</h3>
          <ul className="space-y-2 text-blue-600 text-base">
            {section.items.map((item, i) => (
              <li key={i} className="hover:underline cursor-pointer">
                 <Link
href={`/english/${slugify(item)}`}
                  className="hover:underline cursor-pointer"
                >
                  • {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}