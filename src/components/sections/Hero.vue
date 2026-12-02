<template>
  <div class="home">
    <!-- =====================================================
         HERO
    ====================================================== -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="hero-status" v-reveal>
            <span class="status-dot"></span>
            Available for teaching & web projects
          </div>

          <h1 class="hero-title" v-reveal="80">
            Teaching English,
            <br>
            building for the
            <em>web.</em>
          </h1>

          <div class="hero-role" v-reveal="160">
            <span class="hero-role-label">Wahyu Hendrawan —</span>
            <span class="hero-role-word">
              <Transition name="role" mode="out-in">
                <span :key="roleIndex">{{ roles[roleIndex] }}</span>
              </Transition>
            </span>
          </div>

          <p class="hero-description" v-reveal="220">
            I design engaging learning experiences and build the educational
            technology behind them — blending classroom insight, research,
            and modern web development.
          </p>

          <div class="hero-actions" v-reveal="280">
            <RouterLink to="/projects" class="btn btn-primary">
              See my work
              <i class="fa-solid fa-arrow-right"></i>
            </RouterLink>

            <a :href="cvLink" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
              <i class="fa-solid fa-file-arrow-down"></i>
              Download CV
            </a>

            <div class="hero-socials">
              <a
                v-for="s in socials"
                :key="s.name"
                :href="s.link"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-btn"
                :aria-label="s.name"
              >
                <i :class="s.icon"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- VISUAL -->
        <div class="hero-visual" v-reveal="120">
          <div class="hero-arch">
            <div class="hero-arch-grid"></div>
          </div>

          <img
            src="@/assets/images/profile.png"
            alt="Wahyu Hendrawan"
            class="hero-photo"
            fetchpriority="high"
          >

          <!-- spinning badge -->
          <div class="hero-badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#badge-circle">
                  EDUCATOR • DEVELOPER • RESEARCHER •
                </textPath>
              </text>
            </svg>
            <span class="hero-badge-center">✦</span>
          </div>

          <div class="hero-float hero-float-a">
            <span class="hero-float-icon"><i class="fa-solid fa-award"></i></span>
            <span>
              <strong>GPA 3.88</strong>
              <small>English Education · UNESA</small>
            </span>
          </div>

          <div class="hero-float hero-float-b">
            <span class="hero-float-icon dark"><i class="fa-brands fa-vuejs"></i></span>
            <span>
              <strong>Vue · Supabase</strong>
              <small>{{ projects.length }} learning projects built</small>
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================
         MARQUEE
    ====================================================== -->
    <div class="home-marquee" aria-hidden="true">
      <div class="marquee">
        <div v-for="n in 2" :key="n" class="marquee-track">
          <span v-for="word in marqueeWords" :key="word + n" class="marquee-item">
            {{ word }}
            <i>✦</i>
          </span>
        </div>
      </div>
    </div>

    <!-- =====================================================
         AT A GLANCE (BENTO)
    ====================================================== -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">At a glance</span>
            <h2 v-reveal>Where classrooms meet <em class="accent">code.</em></h2>
          </div>
          <p v-reveal="100">
            A snapshot of who I am — the numbers, the current role, and the
            tools I reach for every day.
          </p>
        </div>

        <div class="bento" ref="bentoRef">
          <!-- About -->
          <article class="card bento-about" v-reveal v-spotlight>
            <span class="bento-label">About</span>
            <p class="bento-quote">
              “I bridge <em>classrooms</em> and <em>code</em> — designing
              learning experiences and the platforms that deliver them.”
            </p>
            <div class="bento-about-foot">
              <span class="chip">English Language Teaching</span>
              <span class="chip">EdTech</span>
              <span class="chip">AI in Education</span>
            </div>
          </article>

          <!-- Stats -->
          <article
            v-for="(stat, i) in stats"
            :key="stat.label"
            class="card bento-stat"
            :class="{ 'is-accent': i === 0 }"
            v-reveal="80 * (i + 1)"
          >
            <span class="bento-label">{{ stat.label }}</span>
            <strong class="bento-number">
              {{ stat.display }}<sup v-if="stat.suffix">{{ stat.suffix }}</sup>
            </strong>
            <small>{{ stat.note }}</small>
          </article>

          <!-- Now -->
          <RouterLink to="/experience" class="card card-hover bento-now" v-reveal="120" v-spotlight>
            <span class="bento-label">
              <span class="status-dot"></span>
              Currently
            </span>
            <div class="bento-now-body">
              <img :src="current.logo" :alt="current.company" class="bento-now-logo">
              <div>
                <h3>{{ current.position }}</h3>
                <p>{{ current.company }}</p>
              </div>
            </div>
            <span class="bento-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          </RouterLink>

          <!-- Toolkit -->
          <article class="card bento-tools" v-reveal="180">
            <span class="bento-label">Toolkit</span>
            <div class="bento-tool-grid">
              <span v-for="tool in tools" :key="tool.name" class="bento-tool" :title="tool.name">
                <i :class="tool.icon"></i>
                <small>{{ tool.name }}</small>
              </span>
            </div>
          </article>

          <!-- Languages + TOEFL -->
          <RouterLink to="/certifications" class="card card-hover bento-lang" v-reveal="240">
            <span class="bento-label">Languages</span>
            <div class="bento-toefl">
              <strong>{{ toefl.score }}</strong>
              <span>
                <b>{{ toefl.name }} score</b>
                <small>Certified by {{ toefl.issuer }}</small>
              </span>
            </div>
            <ul>
              <li>
                <strong>English</strong>
                <span>Professional</span>
              </li>
              <li>
                <strong>Indonesian</strong>
                <span>Native</span>
              </li>
            </ul>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- =====================================================
         SELECTED WORK
    ====================================================== -->
    <section class="section home-work">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Selected work</span>
            <h2 v-reveal>Platforms built for <em class="accent">learners.</em></h2>
          </div>
          <RouterLink to="/projects" class="text-link" v-reveal="100">
            All projects
            <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>
        </div>

        <div class="work-grid">
          <RouterLink
            v-for="(project, i) in projects"
            :key="project.id"
            to="/projects"
            class="card card-hover work-card"
            :class="{ 'work-card-lg': i === 0 }"
            v-reveal="i * 100"
            v-spotlight
          >
            <div class="browser">
              <div class="browser-bar">
                <span></span><span></span><span></span>
                <small>{{ project.url || project.title.toLowerCase().replace(/\s+/g, '') }}</small>
              </div>
              <div class="browser-shot">
                <img :src="project.image" :alt="project.title" loading="lazy">
              </div>
            </div>

            <div class="work-meta">
              <div>
                <small>{{ project.subtitle }}</small>
                <h3>{{ project.title }}</h3>
                <p v-if="i === 0" class="work-desc">{{ project.description }}</p>
              </div>
              <span class="work-arrow"><i class="fa-solid fa-arrow-right i-ne"></i></span>
            </div>

            <div class="chips">
              <span v-for="tech in project.techStack.slice(0, 4)" :key="tech" class="chip">
                {{ tech }}
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- =====================================================
         AWARDS
    ====================================================== -->
    <section class="section home-exp">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Awards</span>
            <h2 v-reveal>Recognized beyond the <em class="accent">classroom.</em></h2>
          </div>
          <RouterLink to="/certifications#awards" class="text-link" v-reveal="100">
            All achievements
            <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>
        </div>

        <div class="exp-list">
          <RouterLink
            v-for="(award, i) in awards"
            :key="award.id"
            to="/certifications#awards"
            class="exp-row"
            v-reveal="i * 70"
          >
            <span class="exp-row-index">0{{ i + 1 }}</span>
            <span class="exp-row-logo award-row-icon"><i :class="award.icon"></i></span>
            <span class="exp-row-main">
              <strong>
                <span class="award-row-rank">{{ award.rank }}</span>
                {{ award.title }}
              </strong>
              <span>{{ award.organizerShort }}</span>
            </span>
            <span class="exp-row-period">{{ award.date }}</span>
            <span class="exp-row-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- =====================================================
         EXPERIENCE LIST
    ====================================================== -->
    <section class="section home-exp">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Experience</span>
            <h2 v-reveal>Where I've <em class="accent">taught</em> & worked.</h2>
          </div>
          <RouterLink to="/experience" class="text-link" v-reveal="100">
            Full journey
            <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>
        </div>

        <div class="exp-list">
          <RouterLink
            v-for="(exp, i) in experiences"
            :key="exp.id"
            to="/experience"
            class="exp-row"
            v-reveal="i * 70"
          >
            <span class="exp-row-index">0{{ i + 1 }}</span>
            <img :src="exp.logo" :alt="exp.company" class="exp-row-logo" loading="lazy">
            <span class="exp-row-main">
              <strong>{{ exp.position }}</strong>
              <span>{{ exp.company }}</span>
            </span>
            <span class="exp-row-period">{{ exp.period }}</span>
            <span class="exp-row-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

import { socials, cvLink } from "@/data/site"
import projects from "@/data/projects"
import experiences from "@/data/experiences"
import { toefl } from "@/data/certifications"
import awards from "@/data/awards"

/* ======================================================
   ROTATING ROLE
====================================================== */

const roles = ["English Educator", "Web Developer", "Researcher", "UI Designer"]
const roleIndex = ref(0)
let roleTimer = null

/* ======================================================
   CONTENT
====================================================== */

const marqueeWords = [
  "English Language Teaching",
  "TOEFL ITP 560 · ETS",
  "Vue.js",
  "Educational Technology",
  "Supabase",
  "Firebase",
  "Curriculum Design",
  "AI in Education",
  "Assessment",
  "Research",
  "UI Design",
  "Public Speaking"
]

const current = experiences[0]

const tools = [
  { name: "Vue", icon: "fa-brands fa-vuejs" },
  { name: "JavaScript", icon: "fa-brands fa-js" },
  { name: "CSS", icon: "fa-brands fa-css3-alt" },
  { name: "Firebase", icon: "fa-solid fa-fire" },
  { name: "Python", icon: "fa-brands fa-python" },
  { name: "Java", icon: "fa-brands fa-java" },
  { name: "R", icon: "fa-solid fa-chart-simple" },
  { name: "Excel", icon: "fa-solid fa-table-cells" }
]

/* ======================================================
   STAT COUNTERS
====================================================== */

const stats = ref([
  { label: "GPA", value: 3.88, decimals: 2, suffix: "/4", note: "Bachelor of English Education", display: "0.00" },
  { label: "Graduated in", value: 3.5, decimals: 1, suffix: "yrs", note: "Ahead of the 4-year schedule", display: "0.0" },
  { label: "Work roles", value: experiences.length, decimals: 0, suffix: "", note: "Teaching & administration", display: "0" },
  { label: "Projects", value: projects.length, decimals: 0, suffix: "", note: "Built for English learners", display: "0" }
])

const bentoRef = ref(null)
let bentoObserver = null

const runCounters = () => {
  const duration = 1400
  const start = performance.now()

  const frame = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)

    stats.value.forEach((s) => {
      s.display = (s.value * eased).toFixed(s.decimals)
    })

    if (t < 1) requestAnimationFrame(frame)
  }

  requestAnimationFrame(frame)
}

onMounted(() => {
  roleTimer = setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % roles.length
  }, 2600)

  bentoObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        runCounters()
        bentoObserver.disconnect()
      }
    },
    { threshold: 0.25 }
  )

  if (bentoRef.value) bentoObserver.observe(bentoRef.value)
})

onBeforeUnmount(() => {
  clearInterval(roleTimer)
  bentoObserver?.disconnect()
})
</script>
