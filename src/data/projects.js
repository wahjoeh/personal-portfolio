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
import nwLineup from "@/assets/images/projects/nightwarden/lineup.webp"
import nwQuiz from "@/assets/images/projects/nightwarden/quiz-picture.webp"
import nwPlay from "@/assets/images/projects/nightwarden/play-easy.webp"
import nwNotebook from "@/assets/images/projects/nightwarden/notebook.webp"
import nwEvidence from "@/assets/images/projects/nightwarden/evidence.webp"
import nwMedium from "@/assets/images/projects/nightwarden/play-medium.webp"
import nwHard from "@/assets/images/projects/nightwarden/play-hard.webp"
import nwMobile from "@/assets/images/projects/nightwarden/mobile.webp"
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
    id: 4,
    featured: false,
    title: "Night Warden",
    subtitle: "Descriptive Text Detective Game",
    description:
      "A browser game that turns descriptive text into detective work. As the night warden, learners walk a dark prison, answer prisoners' English challenges to earn clues, and read descriptions of the escapee's appearance — height, hair, facial features, clothes, and marks, including negatives (\"He isn't wearing a hat\") and comparisons (\"He is taller than me\"). They then match every clue to the right face in a police line-up. Every case is generated so each decoy breaks exactly one clue, three tiers add liars, locked doors, power cuts, and hidden notes, and an Indonesian translation is always one key away. Designed and built from scratch — game design, content, art, and code.",
    techStack: ["JavaScript", "HTML5 Canvas", "CSS", "Web Audio API", "Web Speech API"],
    features: [
      "Descriptive Text Clues",
      "Police Line-up Deduction",
      "Procedural Cases",
      "8 English Challenge Types",
      "Evidence Mini Games",
      "Easy, Medium & Hard Tiers",
      "One-key Indonesian Translation",
      "Keyboard & Touch Controls"
    ],
    image: nwLineup,
    gallery: [
      { src: nwLineup, caption: "The line-up — match every descriptive clue to the right suspect" },
      { src: nwQuiz, caption: "An English challenge: pick the face that fits the description" },
      { src: nwPlay, caption: "Patrolling the prison at night to question prisoners" },
      { src: nwNotebook, caption: "The notebook collects every clue about the escapee" },
      { src: nwEvidence, caption: "Evidence mini game: unscramble the word to open the prisoner file" },
      { src: nwMedium, caption: "Medium tier — a bigger prison with a minimap and locked doors" },
      { src: nwHard, caption: "Hard tier — a huge prison searched by flashlight" },
      { src: nwMobile, caption: "Playable on phones with drag-to-walk touch controls" }
    ],
    url: "github.com/wahjoeh/nightwarden",
    demoLink: "",
    codeLink: "https://github.com/wahjoeh/nightwarden"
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
