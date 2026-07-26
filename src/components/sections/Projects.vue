<template>
  <section class="project" id="project">
    <div class="section-title">
      <span>Portfolio</span>
      <h2>Featured Projects</h2>
      <p>
        A selection of web platforms I've built — from TOEFL simulation
        systems to computer-based test platforms for schools.
      </p>
    </div>

    <div class="project-container">
      <article
        v-for="proj in projects"
        :key="proj.id"
        class="proj-card"
        :class="{ featured: proj.featured }"
      >
        <!-- THUMBNAIL -->
        <div class="proj-thumb">
          <img :src="proj.image" :alt="proj.title">

          <span v-if="proj.featured" class="proj-badge">
            <i class="fa-solid fa-star"></i>
            Featured
          </span>
        </div>

        <!-- BODY -->
        <div class="proj-body">
          <small>{{ proj.subtitle }}</small>
          <h3>{{ proj.title }}</h3>
          <p>{{ proj.description }}</p>

          <!-- TECH STACK -->
          <div class="proj-stack">
            <span v-for="tech in proj.techStack" :key="tech">
              {{ tech }}
            </span>
          </div>

          <!-- FEATURES -->
          <ul class="proj-features">
            <li v-for="feature in proj.features" :key="feature">
              <i class="fa-solid fa-circle-check"></i>
              {{ feature }}
            </li>
          </ul>

          <!-- LINKS -->
          <div class="proj-links">
            <a
              :href="proj.demoLink"
              target="_blank"
              rel="noopener noreferrer"
              class="proj-btn primary"
            >
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              Live Demo
            </a>

            <a
              :href="proj.codeLink"
              target="_blank"
              rel="noopener noreferrer"
              class="proj-btn"
            >
              <i class="fa-brands fa-github"></i>
              View Code
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
/* ======================================================
   IMAGES
   Ganti path/nama file sesuai screenshot proyek kamu.
====================================================== */

import tepExerciseImg from "@/assets/images/projects/tep-exercise.jpg"
import tkaInfiEduImg from "@/assets/images/projects/tka-infiedu.jpg"
import toeflInfiEduImg from "@/assets/images/projects/toefl-infiedu.jpg"

/* ======================================================
   PROJECTS
====================================================== */

const projects = [
  {
    id: 1,
    featured: true,
    title: "TEP Exercise",
    subtitle: "Online TOEFL ITP Simulation Platform",
    description:
      "A web-based TOEFL ITP practice platform featuring Listening, Structure, Reading, Full Test, automatic score conversion, countdown timer, and detailed result analysis. Built to help learners prepare for the TOEFL ITP examination through an interactive Computer-Based Test experience.",
    techStack: [
      "Vue.js",
      "Vite",
      "JavaScript",
      "CSS",
      "Firebase"
    ],
    features: [
      "Listening Test",
      "Structure Test",
      "Reading Test",
      "Full Test",
      "Score Conversion",
      "Timer",
      "Review Answers",
      "Responsive Design"
    ],
    image: tepExerciseImg,
    demoLink: "https://tepexercise.vercel.app/",
    codeLink: "#"
  },
  {
    id: 2,
    featured: false,
    title: "TKA InfiEdu",
    subtitle: "Computer-Based Test Platform",
    description:
      "An interactive Computer-Based Test platform designed for Indonesian junior and senior high school students based on the latest TKA blueprint. The system provides subject-based practice, full simulations, timers, automatic scoring, and a modern user experience.",
    techStack: [
      "Vue.js",
      "Vite",
      "JavaScript",
      "CSS"
    ],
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
    demoLink: "#",
    codeLink: "#"
  },
  {
    id: 3,
    featured: false,
    title: "TOEFL InfiEdu",
    subtitle: "TOEFL Learning Platform",
    description:
      "A modern web platform providing TOEFL learning materials, practice questions, and simulation tests. Designed to improve English proficiency through structured learning resources and interactive exercises.",
    techStack: [
      "Vue.js",
      "Vite",
      "JavaScript",
      "CSS",
      "Firebase"
    ],
    features: [
      "Learning Modules",
      "Practice Tests",
      "Interactive Exercises",
      "User Dashboard",
      "Responsive Interface",
      "Progress Tracking"
    ],
    image: toeflInfiEduImg,
    demoLink: "#",
    codeLink: "#"
  }
]
</script>