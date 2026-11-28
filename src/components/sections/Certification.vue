<template>
  <div class="page">
    <PageHeader eyebrow="Achievements" index="06 / 07">
      <template #title>Proven <em>achievements.</em></template>
      Official English proficiency results, competition awards, and recognition
      from the institutions I've worked with.
    </PageHeader>

    <section class="section cert-section">
      <div class="container">
        <div class="cert-group-head">
          <span class="eyebrow">English proficiency</span>
        </div>

        <article class="cert" v-reveal>
          <!-- SCORE PANEL -->
          <div class="cert-score-panel">
            <div class="cert-score-top">
              <span class="eyebrow cert-eyebrow">English proficiency</span>
              <span class="cert-verified">
                <i class="fa-solid fa-medal"></i>
                {{ toefl.level }} certificate
              </span>
            </div>

            <div>
              <div class="cert-score">
                <span class="cert-score-value">{{ toefl.score }}</span>
                <span class="cert-score-label">
                  {{ toefl.name }}<br>
                  total score
                </span>
              </div>

              <!-- position on the official scale -->
              <div class="cert-meter" :aria-label="`${toefl.score} on a scale of ${toefl.scale.min} to ${toefl.scale.max}`">
                <div class="cert-meter-track">
                  <span class="cert-meter-fill" :style="{ width: pct(toefl.score, toefl.scale) + '%' }"></span>
                </div>
                <div class="cert-meter-scale">
                  <span>{{ toefl.scale.min }}</span>
                  <span>{{ toefl.scale.max }}</span>
                </div>
              </div>
            </div>

            <div class="cert-issuer">
              <span class="cert-issuer-mark">{{ toefl.issuer }}</span>
              <span>
                <small>Issued by</small>
                <strong>{{ toefl.issuerFull }}</strong>
              </span>
              <span class="cert-cefr">
                <small>CEFR</small>
                <strong>{{ toefl.cefr }}</strong>
              </span>
            </div>
          </div>

          <!-- DETAILS -->
          <div class="cert-body">
            <h2>{{ toefl.name }}</h2>
            <p class="cert-fullname">{{ toefl.fullName }}</p>

            <div class="cert-meta">
              <span><i class="fa-regular fa-calendar"></i> {{ toefl.testDate }}</span>
              <span><i class="fa-solid fa-location-dot"></i> {{ toefl.venue }}</span>
            </div>

            <!-- section scores -->
            <ul class="cert-sections">
              <li v-for="section in toefl.sections" :key="section.name">
                <div class="cert-section-top">
                  <span>{{ section.name }}</span>
                  <span class="cert-section-score">
                    <strong>{{ section.score }}</strong>
                    <small>{{ section.cefr }}</small>
                  </span>
                </div>
                <div class="cert-section-track">
                  <span :style="{ width: pct(section.score, section) + '%' }"></span>
                </div>
              </li>
            </ul>

            <div class="cert-actions">
              <button
                v-if="toefl.certificate?.isImage"
                class="btn btn-primary"
                @click="openLightbox([toefl.certificate.url], 0, 'TOEFL ITP Certificate of Achievement — ETS')"
              >
                <i class="fa-solid fa-file-shield"></i>
                View certificate
              </button>

              <a
                v-else-if="toefl.certificate"
                :href="toefl.certificate.url"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                <i class="fa-solid fa-file-shield"></i>
                View certificate (PDF)
              </a>

              <span v-else-if="!isDev" class="proj-private">
                <i class="fa-solid fa-lock"></i>
                Certificate available on request
              </span>
            </div>

            <!-- dev-only hint so the owner knows where the file goes -->
            <p v-if="!toefl.certificate && isDev" class="cert-dev-hint">
              <i class="fa-solid fa-circle-info"></i>
              Dev note (hidden in production): add your certificate as
              <code>src/assets/certificates/{{ toefl.file }}.pdf</code>
              (or .jpg / .png) and it will appear here automatically.
            </p>
          </div>

          <!-- CERTIFICATE PREVIEW -->
          <button
            v-if="toefl.certificate?.isImage"
            class="cert-preview"
            aria-label="Open TOEFL ITP certificate"
            @click="openLightbox([toefl.certificate.url], 0, 'TOEFL ITP Certificate of Achievement — ETS')"
          >
            <img :src="toefl.certificate.url" alt="TOEFL ITP Certificate of Achievement issued by ETS" loading="lazy">
            <span class="cert-preview-tag"><i class="fa-solid fa-expand"></i> View full certificate</span>
          </button>
        </article>

        <!-- AWARDS -->
        <div class="cert-group-head awards-head" id="awards">
          <span class="eyebrow">Awards & recognition</span>
          <span class="page-header-index">{{ awards.length }} awards</span>
        </div>

        <div class="awards-grid">
          <article
            v-for="(award, i) in awards"
            :key="award.id"
            class="card card-hover award"
            v-reveal="i * 90"
            v-spotlight
          >
            <button
              class="award-shot"
              :class="{ portrait: award.portrait }"
              :aria-label="`Open certificate: ${award.title}`"
              @click="openLightbox([award.image], 0, `${award.rank} — ${award.title}`)"
            >
              <img :src="award.image" :alt="`${award.title} certificate`" loading="lazy">
              <span class="award-shot-tag"><i class="fa-solid fa-expand"></i></span>
            </button>

            <div class="award-body">
              <div class="award-top">
                <span class="award-rank">
                  <i :class="award.icon"></i>
                  {{ award.rank }}
                </span>
                <span class="award-date">{{ award.date }}</span>
              </div>

              <h3>{{ award.title }}</h3>
              <p class="award-subtitle">{{ award.subtitle }}</p>
              <p class="award-desc">{{ award.description }}</p>

              <div class="award-foot">
                <span class="award-org">
                  <i class="fa-solid fa-building-columns"></i>
                  {{ award.organizer }}
                </span>
                <div class="chips">
                  <span v-if="award.level" class="chip chip-accent">{{ award.level }}</span>
                  <span v-if="award.team" class="chip">{{ award.team }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from "@/components/ui/PageHeader.vue"
import { toefl } from "@/data/certifications"
import awards from "@/data/awards"
import { useLightbox } from "@/composables/useLightbox"

const { openLightbox } = useLightbox()
const isDev = import.meta.env.DEV

const pct = (value, { min, max }) => Math.round(((value - min) / (max - min)) * 100)
</script>
