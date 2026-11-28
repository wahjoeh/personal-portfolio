<template>
  <div class="page">
    <PageHeader eyebrow="Contact" index="07 / 07">
      <template #title>Let's <em>connect.</em></template>
      Have a question, collaboration idea, or just want to say hi? Reach out
      through any of the channels below — I usually reply pretty quickly.
    </PageHeader>

    <section class="section contact-section">
      <div class="container contact-grid">
        <a
          v-for="(contact, i) in contacts"
          :key="contact.name"
          :href="contact.link"
          target="_blank"
          rel="noopener noreferrer"
          class="card contact-card"
          :style="{ '--brand': contact.color }"
          v-reveal="i * 80"
        >
          <div class="contact-top">
            <span class="contact-icon"><i :class="contact.icon"></i></span>
            <span class="contact-note">{{ contact.note }}</span>
          </div>

          <div class="contact-bottom">
            <div>
              <h3>{{ contact.name }}</h3>
              <p>{{ contact.handle }}</p>
            </div>
            <span class="contact-arrow"><i class="fa-solid fa-arrow-right i-ne"></i></span>
          </div>
        </a>
      </div>

      <div class="container">
        <div class="contact-cv card" v-reveal>
          <div>
            <span class="eyebrow">Résumé</span>
            <h3>Prefer the full picture?</h3>
            <p>Download my CV for a complete overview of my education, experience, and skills.</p>
          </div>
          <a :href="cvLink" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
            <i class="fa-solid fa-file-arrow-down"></i>
            Download CV
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from "@/components/ui/PageHeader.vue"
import { contacts, cvLink } from "@/data/site"
</script>
