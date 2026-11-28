<template>
  <div class="page">
    <PageHeader eyebrow="Skills" index="01 / 07">
      <template #title>What I bring to <em>the table.</em></template>
      A mix of technical ability, teaching expertise, and soft skills sharpened
      through classrooms, organizations, and real projects.
    </PageHeader>

    <!-- CORE COMPETENCIES -->
    <section class="section skills-section">
      <div class="container">
        <div class="skills-head">
          <span class="eyebrow">Core competencies</span>
        </div>

        <div class="comp-grid">
          <article
            v-for="(item, i) in competencies"
            :key="item.title"
            class="card card-hover comp-card"
            v-reveal="i * 70"
            v-spotlight
          >
            <div class="comp-top">
              <span class="comp-icon"><i :class="item.icon"></i></span>
              <span class="comp-index">0{{ i + 1 }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- TECHNICAL + LANGUAGES -->
    <section class="section skills-section skills-tech">
      <div class="container tech-grid">
        <div ref="techGroupRef">
          <div class="skills-head">
            <span class="eyebrow">Technical skills</span>
          </div>

          <div class="bars">
            <div v-for="(tech, i) in technicalSkills" :key="tech.name" class="bar">
              <div class="bar-top">
                <span class="bar-name">
                  <i :class="tech.icon"></i>
                  {{ tech.name }}
                </span>
                <span class="bar-level">{{ tech.level }}</span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill"
                  :style="{
                    transform: `scaleX(${barsVisible ? tech.percent / 100 : 0})`,
                    transitionDelay: `${i * 80}ms`
                  }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="skills-head">
            <span class="eyebrow">Languages</span>
          </div>

          <div class="lang-list">
            <article
              v-for="(lang, i) in languages"
              :key="lang.name"
              class="card lang-card"
              v-reveal="i * 100"
            >
              <span class="lang-code">{{ lang.code }}</span>
              <div>
                <h3>{{ lang.name }}</h3>
                <p>{{ lang.level }}</p>
                <RouterLink v-if="lang.cert" to="/certifications" class="lang-cert">
                  <i class="fa-solid fa-award"></i>
                  {{ lang.cert }}
                  <i class="fa-solid fa-arrow-right"></i>
                </RouterLink>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"
import PageHeader from "@/components/ui/PageHeader.vue"
import { toefl } from "@/data/certifications"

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
    { threshold: 0.25 }
  )

  if (techGroupRef.value) observer.observe(techGroupRef.value)
})

onBeforeUnmount(() => observer?.disconnect())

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
   Adjust "percent" to your own assessment.
====================================================== */

const technicalSkills = [
  { name: "Vue.js", icon: "fa-brands fa-vuejs", level: "Advanced", percent: 88 },
  { name: "JavaScript", icon: "fa-brands fa-js", level: "Advanced", percent: 85 },
  { name: "CSS", icon: "fa-brands fa-css3-alt", level: "Advanced", percent: 85 },
  { name: "Supabase & PostgreSQL", icon: "fa-solid fa-database", level: "Intermediate", percent: 72 },
  { name: "Firebase", icon: "fa-solid fa-fire", level: "Intermediate", percent: 70 },
  { name: "Python", icon: "fa-brands fa-python", level: "Intermediate", percent: 65 },
  { name: "R", icon: "fa-solid fa-chart-simple", level: "Intermediate", percent: 60 },
  { name: "Java", icon: "fa-brands fa-java", level: "Basic", percent: 50 }
]

/* ======================================================
   LANGUAGES
====================================================== */

const languages = [
  { name: "English", level: "Professional working proficiency", code: "EN", cert: `${toefl.name} ${toefl.score} · ${toefl.issuer}` },
  { name: "Indonesian", level: "Native speaker", code: "ID" }
]
</script>
