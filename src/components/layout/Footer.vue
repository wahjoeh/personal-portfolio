<template>
  <footer class="footer">
    <div class="container">
      <!-- CTA -->
      <div class="footer-cta">
        <span class="eyebrow footer-eyebrow">Open to opportunities</span>

        <h2 v-reveal>
          Let's build something
          <em>meaningful</em> together.
        </h2>

        <div class="footer-cta-actions" v-reveal="120">
          <RouterLink to="/contact" class="btn btn-accent">
            Get in touch
            <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>

          <a :href="cvLink" target="_blank" rel="noopener noreferrer" class="btn footer-btn-ghost">
            <i class="fa-solid fa-file-arrow-down"></i>
            Download CV
          </a>
        </div>
      </div>

      <!-- COLUMNS -->
      <div class="footer-grid">
        <div class="footer-col footer-about">
          <RouterLink to="/" class="footer-logo">
            <span class="nav-logo-mark">W</span>
            Wahyu Hendrawan
          </RouterLink>
          <p>
            English educator & Information Systems student crafting learning
            experiences and the digital tools that power them.
          </p>
        </div>

        <div class="footer-col">
          <h4>Navigate</h4>
          <RouterLink v-for="item in navigation" :key="item.path" :to="item.path">
            {{ item.label }}
          </RouterLink>
        </div>

        <div class="footer-col">
          <h4>Connect</h4>
          <a
            v-for="c in contacts"
            :key="c.name"
            :href="c.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ c.name }}
            <i class="fa-solid fa-arrow-right i-ne"></i>
          </a>
        </div>

        <div class="footer-col">
          <h4>Local time</h4>
          <p class="footer-time">{{ time }}</p>
          <p class="footer-place">Surabaya, Indonesia · WIB</p>
        </div>
      </div>

      <!-- BOTTOM -->
      <div class="footer-bottom">
        <span>© {{ year }} Wahyu Hendrawan. All rights reserved.</span>
        <span>Built with Vue & Vite</span>
        <button class="footer-top" aria-label="Back to top" @click="scrollTop">
          Back to top
          <i class="fa-solid fa-arrow-up"></i>
        </button>
      </div>
    </div>

    <div class="footer-wordmark" aria-hidden="true">wahjoeh</div>
  </footer>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"
import { navigation, contacts, cvLink } from "@/data/site"

const year = new Date().getFullYear()
const time = ref("")

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta"
})

const tick = () => {
  time.value = formatter.format(new Date())
}

let timer = null

onMounted(() => {
  tick()
  timer = setInterval(tick, 15000)
})

onBeforeUnmount(() => clearInterval(timer))

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })
</script>
