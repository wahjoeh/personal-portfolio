<template>
  <section class="experience" id="experience">
    <div class="section-title">
      <span>Experience</span>
      <h2>Professional Journey</h2>
      <p>
        Professional experiences that have strengthened my expertise
        in education, administration, leadership, technology,
        and digital innovation.
      </p>
    </div>

    <div class="experience-container">
      <article
        v-for="experience in experiences"
        :key="experience.id"
        class="exp-card"
      >
        <!-- LEFT -->
        <div class="exp-left">
          <div class="exp-icon" :class="{ 'has-logo': experience.logo }">
            <img v-if="experience.logo" :src="experience.logo" :alt="experience.company">
            <i v-else :class="experience.icon"></i>
          </div>
        </div>

        <!-- CONTENT -->
        <div class="exp-content">
          <small>{{ experience.period }}</small>
          <h3>{{ experience.position }}</h3>
          <h4>{{ experience.company }}</h4>
          <p>{{ experience.description }}</p>

          <div class="exp-tags">
            <span v-for="tag in experience.tags" :key="tag">
              {{ tag }}
            </span>
          </div>

          <!-- BUTTON -->
          <div class="exp-footer">
            <button
              type="button"
              class="exp-more"
              @click="toggleCard(experience.id)"
            >
              {{ openCard === experience.id ? 'Hide Details' : 'See Details' }}
              <i
                class="fa-solid"
                :class="openCard === experience.id ? 'fa-chevron-up' : 'fa-chevron-down'"
              ></i>
            </button>
          </div>

          <!-- DETAILS -->
          <transition name="expand">
            <div v-if="openCard === experience.id" class="exp-detail">
              <!-- Gallery -->
              <div class="exp-gallery">
                <img
                  v-for="(image, index) in experience.images"
                  :key="index"
                  :src="image"
                  :alt="experience.company"
                >
              </div>

              <!-- RESPONSIBILITIES -->
              <div class="detail-section">
                <h5>Responsibilities</h5>
                <ul>
                  <li
                    v-for="(item, index) in experience.responsibilities"
                    :key="index"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>

              <!-- ACHIEVEMENTS -->
              <div class="detail-section">
                <h5>Achievements</h5>
                <ul>
                  <li
                    v-for="(item, index) in experience.achievements"
                    :key="index"
                  >
                    {{ item }}
                  </li>
                </ul>
              </div>

              <!-- SKILLS -->
              <div class="detail-section">
                <h5>Skills Developed</h5>
                <div class="detail-tags">
                  <span v-for="skill in experience.skills" :key="skill">
                    {{ skill }}
                  </span>
                </div>
              </div>

              <!-- CERTIFICATE -->
              <div v-if="experience.certificate" class="detail-section">
                <h5>Certificate</h5>
                <a
                  class="certificate-btn"
                  :href="experience.certificate"
                  target="_blank"
                >
                  <i class="fa-solid fa-file-arrow-down"></i>
                  View Certificate
                </a>
              </div>
            </div>
          </transition>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue"

/* ======================================================
   IMAGES
====================================================== */

/* Logos */
import infieduLogo from "@/assets/images/experience/infiedu-logo.png"
import wijayaLogo from "@/assets/images/experience/wijaya-logo.png"
import kmLogo from "@/assets/images/experience/km-logo.png"
import nisLogo from "@/assets/images/experience/nis-logo.png"

/* Infinity Education */
import infiedu1 from "@/assets/images/experience/infiedu1.jpg"
import infiedu2 from "@/assets/images/experience/infiedu2.jpg"
import infiedu3 from "@/assets/images/experience/infiedu3.jpg"

/* Wijaya Putra */
import wijaya1 from "@/assets/images/experience/wijaya1.jpg"
import wijaya2 from "@/assets/images/experience/wijaya2.jpg"
import wijaya3 from "@/assets/images/experience/wijaya3.jpg"

/* Kampus Mengajar */
import km1 from "@/assets/images/experience/km1.jpg"
import km2 from "@/assets/images/experience/km2.jpg"
import km3 from "@/assets/images/experience/km3.jpg"

/* NIS Indonesia */
import nis1 from "@/assets/images/experience/nis1.jpg"
import nis2 from "@/assets/images/experience/nis2.jpg"
import nis3 from "@/assets/images/experience/nis3.jpg"

/* ======================================================
   ACCORDION
====================================================== */

const openCard = ref(null)

const toggleCard = (id) => {
  openCard.value = openCard.value === id ? null : id
}

/* ======================================================
   EXPERIENCES
====================================================== */

const experiences = [
  {
    id: 1,
    icon: "fa-solid fa-user-tie",
    logo: infieduLogo,
    period: "May 2026 — Present",
    position: "Administration Staff & English Tutor",
    company: "Infinity Education Surabaya",
    description:
      "Responsible for managing documents, performing data entry and archiving, and preparing administrative reports to support the institution's operations through systematic administrative management. Also serves as an English tutor, designing learning materials, delivering lessons tailored to students' needs, providing academic guidance, and evaluating students' progress to effectively improve their English proficiency.",
    tags: [
      "Administration",
      "Teaching",
      "Tutoring",
      "English"
    ],
    responsibilities: [
      "Managed documents, data entry, and archiving.",
      "Prepared administrative reports.",
      "Supported the institution's operational workflow through systematic administration.",
      "Designed English learning materials as a tutor.",
      "Delivered lessons tailored to students' needs.",
      "Provided academic guidance and evaluated students' learning progress."
    ],
    achievements: [],
    skills: [
      "Administration",
      "Document Management",
      "Teaching",
      "English",
      "Academic Mentoring"
    ],
    images: [
      infiedu1,
      infiedu2,
      infiedu3
    ],
    certificate: null
  },

  {
    id: 2,
    icon: "fa-solid fa-chalkboard-user",
    logo: wijayaLogo,
    period: "February 2025 — June 2025",
    position: "English Teacher",
    company: "Wijaya Putra Junior High School",
    description:
      "Conducted English lessons for Grade 7 and Grade 8 students, designed curriculum-aligned lesson plans, implemented interactive learning strategies, and evaluated students' learning progress.",
    tags: [
      "Teaching",
      "Lesson Plan",
      "Assessment",
      "Curriculum"
    ],
    responsibilities: [
      "Taught English for Grade 7 and Grade 8 students.",
      "Prepared lesson plans aligned with the curriculum.",
      "Developed classroom learning activities.",
      "Evaluated students through assignments and assessments."
    ],
    achievements: [
      "Created engaging classroom learning experiences.",
      "Implemented interactive teaching strategies.",
      "Supported students' language development."
    ],
    skills: [
      "Teaching",
      "Communication",
      "Classroom Management",
      "Curriculum Design",
      "Assessment"
    ],
    images: [
      wijaya1,
      wijaya2,
      wijaya3
    ],
    certificate: null
  },

  {
    id: 3,
    icon: "fa-solid fa-school",
    logo: kmLogo,
    period: "September 2024 — December 2024",
    position: "Teacher",
    company: "Ketintang 2 Primary School",
    description:
      "Developed innovative teaching media, trained teachers to use AI-based educational tools, and supported literacy and numeracy learning during the Kampus Mengajar program.",
    tags: [
      "AI Education",
      "Teaching Media",
      "Literacy",
      "Numeracy"
    ],
    responsibilities: [
      "Designed innovative teaching media.",
      "Conducted literacy and numeracy learning.",
      "Assisted classroom teachers.",
      "Introduced AI tools for education."
    ],
    achievements: [
      "Created Num-ladder learning media.",
      "Developed Mini-diary for English literacy.",
      "Supported school digital branding."
    ],
    skills: [
      "Educational Technology",
      "AI",
      "Teaching",
      "Creativity",
      "Teamwork"
    ],
    images: [
      km1,
      km2,
      km3
    ],
    certificate: null
  },

  {
    id: 4,
    icon: "fa-solid fa-building",
    logo: nisLogo,
    period: "June 2024 — August 2024",
    position: "Administration Staff",
    company: "NIS Indonesia",
    description:
      "Managed administrative operations including document management, data entry, data archiving, and preparation of official correspondence to support company operations.",
    tags: [
      "Administration",
      "Microsoft Excel",
      "Documentation",
      "Data Entry"
    ],
    responsibilities: [
      "Managed company documentation.",
      "Performed data entry and archiving.",
      "Prepared official correspondence.",
      "Supported administrative operations."
    ],
    achievements: [
      "Improved document organization.",
      "Maintained accurate company records.",
      "Supported daily administrative workflow."
    ],
    skills: [
      "Administration",
      "Microsoft Excel",
      "Document Management",
      "Communication"
    ],
    images: [
      nis1,
      nis2,
      nis3
    ],
    certificate: null
  }
]
</script>