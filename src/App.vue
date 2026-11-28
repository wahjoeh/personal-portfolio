<template>
  <div class="scroll-progress" :style="{ transform: `scaleX(${progress})` }"></div>

  <Navbar />

  <main id="main">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>

  <Footer />

  <Lightbox />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

import Navbar from "@/components/layout/Navbar.vue"
import Footer from "@/components/layout/Footer.vue"
import Lightbox from "@/components/ui/Lightbox.vue"

const progress = ref(0)

const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
}

onMounted(() => {
  window.addEventListener("scroll", updateProgress, { passive: true })
  window.addEventListener("resize", updateProgress)
  updateProgress()
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateProgress)
  window.removeEventListener("resize", updateProgress)
})
</script>

<style>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 250;
  height: 3px;
  background: var(--accent);
  transform-origin: 0 50%;
  transform: scaleX(0);
  pointer-events: none;
}
</style>
