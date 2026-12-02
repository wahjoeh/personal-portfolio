<template>
  <div class="page">
    <PageHeader eyebrow="Portfolio" index="02 / 07">
      <template #title>Featured <em>projects.</em></template>
      A selection of web platforms and games I've built — from TOEFL
      preparation systems and an English detective game to computer-based
      test platforms for schools.
    </PageHeader>

    <section class="section proj-section">
      <div class="container">
        <article
          v-for="(proj, i) in projects"
          :key="proj.id"
          class="proj"
          :class="{ reverse: i % 2 === 1 }"
          v-reveal
        >
          <!-- VISUAL -->
          <div class="proj-visual">
            <div class="browser">
              <div class="browser-bar">
                <span></span><span></span><span></span>
                <small>{{ proj.url || proj.title }}</small>
              </div>
              <button
                v-if="proj.gallery?.length"
                class="browser-shot proj-shot-btn"
                :aria-label="`Open ${proj.title} screenshots`"
                @click="openGallery(proj, 0)"
              >
                <img :src="proj.image" :alt="proj.title" loading="lazy">
                <span class="proj-shot-tag"><i class="fa-solid fa-expand"></i> {{ proj.gallery.length }} screenshots</span>
              </button>
              <div v-else class="browser-shot">
                <img :src="proj.image" :alt="proj.title" loading="lazy">
              </div>
            </div>

            <div
              v-if="proj.gallery?.length"
              class="proj-thumbs"
              :style="{ '--thumbs': proj.gallery.length }"
            >
              <button
                v-for="(shot, s) in proj.gallery"
                :key="shot.src"
                class="proj-thumb"
                :aria-label="`Open screenshot: ${shot.caption}`"
                @click="openGallery(proj, s)"
              >
                <img :src="shot.src" :alt="shot.caption" loading="lazy">
              </button>
            </div>

            <span v-if="proj.featured" class="proj-badge">
              <i class="fa-solid fa-star"></i>
              Featured
            </span>
          </div>

          <!-- BODY -->
          <div class="proj-body">
            <span class="proj-index">0{{ i + 1 }}</span>
            <small class="proj-subtitle">{{ proj.subtitle }}</small>
            <h2>{{ proj.title }}</h2>
            <p>{{ proj.description }}</p>

            <ul class="proj-features">
              <li v-for="feature in proj.features" :key="feature">
                <i class="fa-solid fa-check"></i>
                {{ feature }}
              </li>
            </ul>

            <div class="chips">
              <span v-for="tech in proj.techStack" :key="tech" class="chip">{{ tech }}</span>
            </div>

            <div class="proj-links">
              <a
                v-if="proj.demoLink"
                :href="proj.demoLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                Visit live site
                <i class="fa-solid fa-arrow-right i-ne"></i>
              </a>

              <a
                v-if="proj.codeLink"
                :href="proj.codeLink"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-ghost"
              >
                <i class="fa-brands fa-github"></i>
                View code
              </a>

              <span v-if="!proj.demoLink && !proj.codeLink" class="proj-private">
                <i class="fa-solid fa-lock"></i>
                Private deployment — demo available on request
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from "@/components/ui/PageHeader.vue"
import projects from "@/data/projects"
import { useLightbox } from "@/composables/useLightbox"

const { openLightbox } = useLightbox()

const openGallery = (proj, index) => {
  openLightbox(
    proj.gallery.map((shot) => shot.src),
    index,
    proj.gallery.map((shot) => `${proj.title} — ${shot.caption}`)
  )
}
</script>
