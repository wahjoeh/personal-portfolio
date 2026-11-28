<template>
  <div class="page">
    <PageHeader eyebrow="Experience" index="03 / 07">
      <template #title>Professional <em>journey.</em></template>
      Professional experiences that have strengthened my expertise in
      education, administration, leadership, technology, and digital innovation.
    </PageHeader>

    <section class="section exp-section">
      <div class="container">
        <article
          v-for="(experience, i) in experiences"
          :key="experience.id"
          class="xp"
          :class="{ open: openCard === experience.id }"
          v-reveal
        >
          <!-- META -->
          <aside class="xp-meta">
            <span class="xp-index">0{{ i + 1 }}</span>
            <img :src="experience.logo" :alt="experience.company" class="xp-logo" loading="lazy">
            <span class="xp-period">{{ experience.period }}</span>
            <span v-if="i === 0" class="chip chip-accent xp-now">
              <span class="status-dot"></span>
              Current
            </span>
          </aside>

          <!-- CONTENT -->
          <div class="xp-body">
            <h4>{{ experience.company }}</h4>
            <h3>{{ experience.position }}</h3>
            <p class="xp-desc">{{ experience.description }}</p>

            <div class="chips">
              <span v-for="tag in experience.tags" :key="tag" class="chip">{{ tag }}</span>
            </div>

            <!-- Gallery preview -->
            <div class="xp-gallery">
              <button
                v-for="(image, idx) in experience.images"
                :key="idx"
                class="xp-shot"
                :aria-label="`Open photo ${idx + 1} of ${experience.company}`"
                @click="openLightbox(experience.images, idx, experience.company)"
              >
                <img :src="image" :alt="experience.company" loading="lazy">
                <span><i class="fa-solid fa-expand"></i></span>
              </button>
            </div>

            <button
              type="button"
              class="xp-toggle"
              :aria-expanded="openCard === experience.id"
              @click="toggleCard(experience.id)"
            >
              {{ openCard === experience.id ? "Hide details" : "Responsibilities & achievements" }}
              <span class="xp-toggle-icon"><i class="fa-solid fa-plus"></i></span>
            </button>

            <Transition name="expand">
              <div v-if="openCard === experience.id" class="xp-detail">
                <div v-if="experience.responsibilities.length" class="xp-detail-col">
                  <h5>Responsibilities</h5>
                  <ul>
                    <li v-for="(item, idx) in experience.responsibilities" :key="idx">{{ item }}</li>
                  </ul>
                </div>

                <div v-if="experience.achievements.length" class="xp-detail-col">
                  <h5>Achievements</h5>
                  <ul>
                    <li v-for="(item, idx) in experience.achievements" :key="idx">{{ item }}</li>
                  </ul>
                </div>

                <div class="xp-detail-col xp-detail-full">
                  <h5>Skills developed</h5>
                  <div class="chips">
                    <span v-for="skill in experience.skills" :key="skill" class="chip chip-accent">
                      {{ skill }}
                    </span>
                  </div>
                </div>

                <a
                  v-if="experience.certificate"
                  class="btn btn-ghost btn-sm"
                  :href="experience.certificate"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-solid fa-file-arrow-down"></i>
                  View certificate
                </a>
              </div>
            </Transition>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue"

import PageHeader from "@/components/ui/PageHeader.vue"
import experiences from "@/data/experiences"
import { useLightbox } from "@/composables/useLightbox"

const { openLightbox } = useLightbox()

const openCard = ref(null)

const toggleCard = (id) => {
  openCard.value = openCard.value === id ? null : id
}
</script>
