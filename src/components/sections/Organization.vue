<template>
  <div class="page">
    <PageHeader eyebrow="Organization" index="04 / 07">
      <template #title>Leading <em>beyond</em> the classroom.</template>
      Leadership and involvement across university units, student associations,
      and communities that shaped my collaboration, coordination, and event
      management skills.
    </PageHeader>

    <section class="section org-section">
      <div class="container">
        <div class="org-list">
          <article
            v-for="(org, index) in organizations"
            :key="org.id"
            class="card org-card"
            :class="{ 'has-gallery': org.images.length, featured: index < 2 }"
            v-reveal="(index % 2) * 80"
            v-spotlight
          >
            <div class="org-top">
              <img :src="org.logo" :alt="org.name" class="org-logo" loading="lazy">
              <span class="org-period">{{ org.period }}</span>
            </div>

            <h3>{{ org.role }}</h3>
            <h4>{{ org.name }}</h4>
            <p>{{ org.description }}</p>

            <div class="chips">
              <span v-for="tag in org.tags" :key="tag" class="chip">{{ tag }}</span>
            </div>

            <div v-if="org.images.length" class="org-gallery">
              <button
                v-for="(image, i) in org.images.map(toPhoto)"
                :key="i"
                class="org-shot"
                :aria-label="`Open photo ${i + 1} of ${org.name}`"
                @click="openOrgGallery(org, i)"
              >
                <img
                  :src="image.src"
                  :alt="image.caption || org.name"
                  :style="image.pos ? { objectPosition: image.pos } : null"
                  loading="lazy"
                >
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from "@/components/ui/PageHeader.vue"
import { useLightbox } from "@/composables/useLightbox"

const { openLightbox } = useLightbox()

// a gallery item is either an image import or { src, caption, pos }
const toPhoto = (image) => (typeof image === "string" ? { src: image } : image)

const openOrgGallery = (org, index) => {
  const photos = org.images.map(toPhoto)
  openLightbox(
    photos.map((photo) => photo.src),
    index,
    photos.map((photo) => (photo.caption ? `${org.name} — ${photo.caption}` : org.name))
  )
}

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

import protocolPti from "@/assets/images/organization/protocol-pti-2025.webp"
import protocolKonaspi from "@/assets/images/organization/protocol-konaspi-2024.webp"
import protocolGraduation from "@/assets/images/organization/protocol-graduation.webp"

/* ======================================================
   GALLERY — Academic Mobility Ambassador
====================================================== */

import ambassador2025 from "@/assets/images/organization/ambassador-2025.webp"
import ambassadorMuri from "@/assets/images/organization/ambassador-muri-2024.webp"
import ambassadorExhibition from "@/assets/images/organization/ambassador-exhibition.webp"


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
      { src: protocolPti, caption: "Protocol team at PTI 2025, Surabaya (19–21 Nov 2025)", pos: "40% center" },
      { src: protocolKonaspi, caption: "Protocol crew at KONASPI XI 2024, the National Education Convention at Graha UNESA", pos: "center 72%" },
      { src: protocolGraduation, caption: "On duty at the UNESA graduation ceremony", pos: "center 60%" }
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
      { src: ambassador2025, caption: "Academic Mobility Ambassadors 2025 at the UNESA main campus" },
      { src: ambassadorMuri, caption: "MURI record event for MBKM products, Surabaya (3 Feb 2024)" },
      { src: ambassadorExhibition, caption: "Ambassador team at the MBKM exhibition booth with the MURI record award" }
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
