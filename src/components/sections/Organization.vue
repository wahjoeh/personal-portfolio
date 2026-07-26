<template>
  <section class="organization" id="organization">
    <div class="section-title">
      <span>Organization</span>
      <h2>Organizational Experience</h2>
      <p>
        Leadership and involvement across university units, student
        associations, and communities that shaped my collaboration,
        coordination, and event management skills.
      </p>
    </div>

    <div class="organization-container">
      <div
        v-for="(org, index) in organizations"
        :key="org.id"
        class="org-item"
      >
        <!-- MARKER -->
        <div class="org-marker">
          <div class="org-dot" :class="{ 'has-logo': org.logo }">
            <img v-if="org.logo" :src="org.logo" :alt="org.name">
            <i v-else :class="org.icon"></i>
          </div>
          <div v-if="index !== organizations.length - 1" class="org-line"></div>
        </div>

        <!-- CARD -->
        <div class="org-card">
          <div class="org-card-top">
            <div>
              <h3>{{ org.role }}</h3>
              <h4>{{ org.name }}</h4>
            </div>

            <span class="org-period">{{ org.period }}</span>
          </div>

          <p>{{ org.description }}</p>

          <div class="org-tags">
            <span v-for="tag in org.tags" :key="tag">{{ tag }}</span>
          </div>

          <!-- BUTTON (only for orgs that have gallery/detail data) -->
          <div v-if="org.images && org.images.length" class="org-footer">
            <button
              type="button"
              class="org-more"
              @click="toggleCard(org.id)"
            >
              {{ openCard === org.id ? 'Hide Details' : 'See Details' }}
              <i
                class="fa-solid"
                :class="openCard === org.id ? 'fa-chevron-up' : 'fa-chevron-down'"
              ></i>
            </button>
          </div>

          <!-- DETAIL (gallery + extra notes) -->
          <transition name="org-expand">
            <div v-if="openCard === org.id" class="org-detail">
              <div class="org-gallery">
                <img
                  v-for="(image, i) in org.images"
                  :key="i"
                  :src="image"
                  :alt="org.name"
                >
              </div>

              <ul v-if="org.details && org.details.length" class="org-detail-list">
                <li v-for="(item, i) in org.details" :key="i">{{ item }}</li>
              </ul>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue"

/* ======================================================
   LOGOS
====================================================== */

import unesaLogo from "@/assets/images/organization/unesa-logo.png"
import ukmProtocolLogo from "@/assets/images/organization/ukm-protocol-logo.png"
import elesaLogo from "@/assets/images/organization/elesa-logo.png"
import edsaLogo from "@/assets/images/organization/edsa-logo.png"
import srcLogo from "@/assets/images/organization/src-logo.png"
import osisLogo from "@/assets/images/organization/osis-logo.png"

/* ======================================================
   GALLERY — UKM Protocol Unit
====================================================== */

import protocol1 from "@/assets/images/organization/protocol1.jpg"
import protocol2 from "@/assets/images/organization/protocol2.jpg"
import protocol3 from "@/assets/images/organization/protocol3.jpg"

/* ======================================================
   GALLERY — Academic Mobility Ambassador
====================================================== */

import ambassador1 from "@/assets/images/organization/ambassador1.jpg"
import ambassador2 from "@/assets/images/organization/ambassador2.jpg"
import ambassador3 from "@/assets/images/organization/ambassador3.jpg"

/* ======================================================
   ACCORDION
====================================================== */

const openCard = ref(null)

const toggleCard = (id) => {
  openCard.value = openCard.value === id ? null : id
}

/* ======================================================
   ORGANIZATIONS
====================================================== */

const organizations = [
  {
    id: 1,
    icon: "fa-solid fa-shield-halved",
    logo: ukmProtocolLogo,
    role: "Chairman",
    name: "UKM Protocol Unit of State University of Surabaya",
    period: "2025 — 2026",
    description:
      "Carried out protocol responsibilities for events at the university, national, and international levels.",
    tags: [
      "Leadership",
      "Protocol",
      "Event Management"
    ],
    images: [
      protocol1,
      protocol2,
      protocol3
    ],
    details: []
  },
  {
    id: 2,
    icon: "fa-solid fa-globe",
    logo: unesaLogo,
    role: "Academic Mobility Ambassador",
    name: "State University of Surabaya",
    period: "2024 — 2026",
    description:
      "Designed visual materials and managed the administration and distribution of certificates.",
    tags: [
      "Ambassador",
      "Visual Design",
      "Administration"
    ],
    images: [
      ambassador1,
      ambassador2,
      ambassador3
    ],
    details: []
  },
  {
    id: 3,
    icon: "fa-solid fa-graduation-cap",
    logo: elesaLogo,
    role: "Academic Affairs Secretary",
    name: "English Language Education Student Association",
    period: "2023 — 2024",
    description:
      "Held responsibility for planning, coordinating, and managing all academic division activities.",
    tags: [
      "Academic Affairs",
      "Coordination",
      "Leadership"
    ],
    images: [],
    details: []
  },
  {
    id: 4,
    icon: "fa-solid fa-users-gear",
    logo: edsaLogo,
    role: "Human Research Development Staff",
    name: "English Department Student Association",
    period: "2022 — 2023",
    description:
      "Chairman of the Webinar and Training for English Proficiency Test (WARTEST) 2023 committee.",
    tags: [
      "HR Development",
      "Event Committee",
      "English Proficiency"
    ],
    images: [],
    details: []
  },
  {
    id: 5,
    icon: "fa-solid fa-flask",
    logo: srcLogo,
    role: "General Member",
    name: "UKM Scientific Research Club",
    period: "2022 — 2023",
    description:
      "Participated as a general member, contributing to the club's research-oriented activities and programs.",
    tags: [
      "Research",
      "Membership"
    ],
    images: [],
    details: []
  },
  {
    id: 6,
    icon: "fa-solid fa-school",
    logo: osisLogo,
    role: "General Member",
    name: "Senior High School Students Council (OSIS)",
    period: "2019 — 2020",
    description:
      "Participated as a general member, supporting student council programs and school activities.",
    tags: [
      "Student Council",
      "Membership"
    ],
    images: [],
    details: []
  }
]
</script>