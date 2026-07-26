<template>
  <section class="skills" id="skills">
    <div class="section-title">
      <span>Skills</span>
      <h2>What I Bring to the Table</h2>
      <p>
        A mix of technical ability, teaching expertise, and soft skills
        sharpened through classrooms, organizations, and real projects.
      </p>
    </div>

    <div class="skills-container">
      <!-- CORE COMPETENCIES -->
      <div class="skills-group">
        <h3 class="group-title">
          <i class="fa-solid fa-star"></i>
          Core Competencies
        </h3>

        <div class="competency-grid">
          <div
            v-for="item in competencies"
            :key="item.title"
            class="competency-card"
          >
            <div class="competency-icon">
              <i :class="item.icon"></i>
            </div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>

      <!-- TECHNICAL SKILLS -->
      <div class="skills-group" ref="techGroupRef">
        <h3 class="group-title">
          <i class="fa-solid fa-code"></i>
          Technical Skills
        </h3>

        <div class="skill-bars">
          <div
            v-for="tech in technicalSkills"
            :key="tech.name"
            class="skill-bar"
          >
            <div class="skill-bar-top">
              <span class="skill-name">
                <i :class="tech.icon"></i>
                {{ tech.name }}
              </span>
              <span class="skill-level">{{ tech.level }}</span>
            </div>

            <div class="skill-track">
              <div
                class="skill-fill"
                :style="{ width: barsVisible ? tech.percent + '%' : '0%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- LANGUAGES -->
      <div class="skills-group">
        <h3 class="group-title">
          <i class="fa-solid fa-language"></i>
          Languages
        </h3>

        <div class="language-grid">
          <div
            v-for="lang in languages"
            :key="lang.name"
            class="language-card"
          >
            <span class="language-flag">{{ lang.flag }}</span>
            <div>
              <h4>{{ lang.name }}</h4>
              <p>{{ lang.level }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

/* ======================================================
   ANIMATE BARS ON SCROLL INTO VIEW
====================================================== */

const techGroupRef = ref(null)
const barsVisible = ref(false)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        barsVisible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.3 }
  )

  if (techGroupRef.value) {
    observer.observe(techGroupRef.value)
  }
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})

/* ======================================================
   CORE COMPETENCIES
====================================================== */

const competencies = [
  {
    icon: "fa-solid fa-comments",
    title: "Communication & Interpersonal Skills",
    description:
      "Developed exceptional communication and interpersonal skills while serving as a university protocol officer."
  },
  {
    icon: "fa-solid fa-users",
    title: "Leadership",
    description:
      "Served as a leader in various organizations and events, overseeing planning and decision-making processes."
  },
  {
    icon: "fa-solid fa-lightbulb",
    title: "Creativity",
    description:
      "Design and develop interactive learning materials to foster students' interest and engagement."
  },
  {
    icon: "fa-solid fa-clipboard-check",
    title: "Structuring Effective Assessment",
    description:
      "Created clear rubrics to comprehensively assess student understanding and progress."
  },
  {
    icon: "fa-solid fa-code",
    title: "Programming",
    description:
      "Capable of delivering coding lessons and designing programming learning materials in Python, R, and Java."
  }
]

/* ======================================================
   TECHNICAL SKILLS
   Sesuaikan "percent" dengan penilaian kamu sendiri.
====================================================== */

const technicalSkills = [
  { name: "Vue.js", icon: "fa-brands fa-vuejs", level: "Advanced", percent: 88 },
  { name: "JavaScript", icon: "fa-brands fa-js", level: "Advanced", percent: 85 },
  { name: "CSS", icon: "fa-brands fa-css3-alt", level: "Advanced", percent: 85 },
  { name: "Firebase", icon: "fa-solid fa-fire", level: "Intermediate", percent: 70 },
  { name: "Python", icon: "fa-brands fa-python", level: "Intermediate", percent: 65 },
  { name: "R", icon: "fa-solid fa-chart-simple", level: "Intermediate", percent: 60 },
  { name: "Java", icon: "fa-brands fa-java", level: "Basic", percent: 50 }
]

/* ======================================================
   LANGUAGES
====================================================== */

const languages = [
  { name: "Indonesian", level: "Native", flag: "ɪᴅ" },
  { name: "English", level: "Professional Working Proficiency", flag: "ᴇɴ" }
]
</script>