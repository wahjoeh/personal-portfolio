<template>
  <div class="page">
    <PageHeader eyebrow="Education" index="05 / 07">
      <template #title>Academic <em>journey.</em></template>
      A journey of continuous learning, from elementary school to completing a
      bachelor's degree ahead of schedule while pursuing another undergraduate
      degree in Information Systems.
    </PageHeader>

    <section class="section edu-section">
      <div class="container">
        <!-- UNIVERSITIES -->
        <div class="edu-uni-grid">
          <article
            v-for="(uni, i) in universities"
            :key="uni.name"
            class="card edu-uni"
            :class="{ primary: i === 0 }"
            v-reveal="i * 100"
          >
            <div class="edu-uni-top">
              <img :src="uni.logo" :alt="uni.name" class="edu-uni-logo">
              <span class="edu-uni-period">{{ uni.period }}</span>
            </div>

            <div class="edu-badges">
              <span v-for="badge in uni.badges" :key="badge.label" class="edu-badge" :class="badge.tone">
                <i :class="badge.icon"></i>
                {{ badge.label }}
              </span>
            </div>

            <h3>{{ uni.name }}</h3>
            <h4>{{ uni.degree }}</h4>

            <div v-if="uni.gpa" class="edu-gpa">
              <span class="edu-gpa-value">{{ uni.gpa }}</span>
              <span class="edu-gpa-label">{{ uni.gpaLabel || "GPA" }}<br>out of 4.00</span>
            </div>

            <div class="chips">
              <span v-for="tag in uni.tags" :key="tag" class="chip">{{ tag }}</span>
            </div>
          </article>
        </div>

        <!-- SCHOOLS -->
        <div class="edu-schools">
          <span class="eyebrow">Earlier education</span>

          <ol class="edu-timeline">
            <li v-for="(school, i) in schools" :key="school.name" class="edu-school" v-reveal="i * 80">
              <span class="edu-school-period">{{ school.period }}</span>
              <span class="edu-school-dot"></span>
              <img :src="school.logo" :alt="school.name" class="edu-school-logo" loading="lazy">
              <span class="edu-school-text">
                <strong>{{ school.name }}</strong>
                <span v-if="school.note">{{ school.note }}</span>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from "@/components/ui/PageHeader.vue"

import unesaLogo from "@/assets/images/unesa.png"
import utLogo from "@/assets/images/ut.png"
import smaLogo from "@/assets/images/sma.png"
import smpLogo from "@/assets/images/smp.png"
import sdLogo from "@/assets/images/sd.png"

const universities = [
  {
    name: "State University of Surabaya",
    degree: "Bachelor of English Education",
    period: "2022 – 2026",
    logo: unesaLogo,
    gpa: "3.88",
    badges: [
      { label: "Graduated", icon: "fa-solid fa-circle-check", tone: "success" },
      { label: "Completed in 3.5 years", icon: "fa-solid fa-bolt", tone: "" }
    ],
    tags: ["English Language Teaching", "Educational Technology", "AI in Education", "Research"]
  },
  {
    name: "Open University",
    degree: "Bachelor of Information Systems",
    period: "2023 – 2027",
    logo: utLogo,
    gpa: "3.54",
    gpaLabel: "Current GPA",
    badges: [
      { label: "Currently enrolled", icon: "fa-solid fa-book-open", tone: "info" },
      { label: "Expected to graduate 2027", icon: "fa-solid fa-graduation-cap", tone: "" },
      { label: "Parallel degree", icon: "fa-solid fa-code-branch", tone: "" }
    ],
    tags: ["Software Development", "Database", "Information Systems", "Web Development"]
  }
]

const schools = [
  { name: "SMA Negeri 1 Tuban", note: "Social Major", period: "2018 – 2021", logo: smaLogo },
  { name: "SMP Negeri 5 Tuban", note: "", period: "2015 – 2018", logo: smpLogo },
  { name: "SD Negeri Tasikmadu 1", note: "", period: "2009 – 2015", logo: sdLogo }
]
</script>
