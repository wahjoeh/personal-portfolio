/* ======================================================
   PROJECTS
   Use "" for demoLink / codeLink that aren't public yet —
   the button is hidden automatically.
====================================================== */

import texoHome from "@/assets/images/projects/texo/home.webp"
import texoMobile from "@/assets/images/projects/texo/mobile.webp"
import texoLearn from "@/assets/images/projects/texo/learn.webp"
import texoPlan from "@/assets/images/projects/texo/plan.webp"
import texoLesson from "@/assets/images/projects/texo/lesson-reading.webp"
import texoStructure from "@/assets/images/projects/texo/structure-test.webp"
import texoReading from "@/assets/images/projects/texo/reading-test.webp"
import tkaInfiEduImg from "@/assets/images/projects/tka-infiedu.jpg"
import toeflInfiEduImg from "@/assets/images/projects/toefl-infiedu.jpg"

export default [
  {
    id: 1,
    featured: true,
    title: "TEXO — TEP Exercise Online",
    subtitle: "TOEFL ITP Preparation Platform",
    description:
      "A full TOEFL ITP preparation platform that goes beyond test simulation. Learners take timed CBT-style practice and Full Tests with official score conversion, then review every question. Each answer is tagged by question type to drive a personal study planner: wrong answers return through spaced repetition, weakest lessons are prioritized, and around 30 Indonesian-language lessons cover Listening, Structure, and Reading. Designed and built end to end — content, front end, and Supabase back end.",
    techStack: ["Vue.js", "Supabase", "PostgreSQL", "Vite", "JavaScript", "Vercel"],
    features: [
      "Timed Practice & Full Test",
      "Official Score Conversion",
      "Per-question Review",
      "Study Planner & Daily Plan",
      "Spaced-repetition Mistake Bank",
      "Weakness Analysis",
      "30 Guided Lessons",
      "Monthly Leaderboard & Ranks"
    ],
    image: texoHome,
    // optional screenshot gallery, opened in the lightbox
    gallery: [
      { src: texoHome, caption: "Dashboard — rank badge, today's plan and quick start" },
      { src: texoLearn, caption: "Learning paths — 28 guided lessons across three skills" },
      { src: texoPlan, caption: "Study planner — target score, daily plan and mistake bank" },
      { src: texoLesson, caption: "A Reading lesson with goals and the question types it trains" },
      { src: texoStructure, caption: "Timed Structure test with question navigator" },
      { src: texoReading, caption: "Reading section in a CBT-style layout" },
      { src: texoMobile, caption: "Fully responsive — dashboard, lesson and planner on mobile" }
    ],
    url: "tepexercise.vercel.app",
    demoLink: "https://tepexercise.vercel.app/",
    codeLink: ""
  },
  {
    id: 2,
    featured: false,
    title: "TKA InfiEdu",
    subtitle: "Computer-Based Test Platform",
    description:
      "An interactive Computer-Based Test platform designed for Indonesian junior and senior high school students based on the latest TKA blueprint. The system provides subject-based practice, full simulations, timers, automatic scoring, and a modern user experience.",
    techStack: ["Vue.js", "Vite", "JavaScript", "CSS"],
    features: [
      "SMP & SMA Modules",
      "Mathematics",
      "Bahasa Indonesia",
      "English",
      "Science",
      "Full Simulation",
      "Question Navigation",
      "Automatic Scoring"
    ],
    image: tkaInfiEduImg,
    url: "",
    demoLink: "",
    codeLink: ""
  },
  {
    id: 3,
    featured: false,
    title: "TOEFL InfiEdu",
    subtitle: "TOEFL Learning Platform",
    description:
      "A modern web platform providing TOEFL learning materials, practice questions, and simulation tests. Designed to improve English proficiency through structured learning resources and interactive exercises.",
    techStack: ["Vue.js", "Vite", "JavaScript", "CSS", "Firebase"],
    features: [
      "Learning Modules",
      "Practice Tests",
      "Interactive Exercises",
      "User Dashboard",
      "Responsive Interface",
      "Progress Tracking"
    ],
    image: toeflInfiEduImg,
    url: "",
    demoLink: "",
    codeLink: ""
  }
]
