<template>
  <Transition name="lightbox">
    <div
      v-if="state.open"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="currentCaption || 'Image preview'"
      @click.self="closeLightbox"
    >
      <button class="lightbox-close" aria-label="Close" @click="closeLightbox">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <button
        v-if="state.images.length > 1"
        class="lightbox-nav prev"
        aria-label="Previous image"
        @click="step(-1)"
      >
        <i class="fa-solid fa-arrow-left"></i>
      </button>

      <figure class="lightbox-figure">
        <img :key="state.images[state.index]" :src="state.images[state.index]" :alt="currentCaption">
        <figcaption>
          <span>{{ currentCaption }}</span>
          <span class="lightbox-count">{{ state.index + 1 }} / {{ state.images.length }}</span>
        </figcaption>
      </figure>

      <button
        v-if="state.images.length > 1"
        class="lightbox-nav next"
        aria-label="Next image"
        @click="step(1)"
      >
        <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from "vue"
import { useLightbox } from "@/composables/useLightbox"

const { state, closeLightbox, step } = useLightbox()

// caption may be one string for the set or an array with one per image
const currentCaption = computed(() =>
  Array.isArray(state.caption) ? state.caption[state.index] ?? "" : state.caption
)

const onKey = (e) => {
  if (!state.open) return
  if (e.key === "Escape") closeLightbox()
  if (e.key === "ArrowRight") step(1)
  if (e.key === "ArrowLeft") step(-1)
}

watch(
  () => state.open,
  (open) => {
    document.documentElement.style.overflow = open ? "hidden" : ""
  }
)

onMounted(() => window.addEventListener("keydown", onKey))
onBeforeUnmount(() => window.removeEventListener("keydown", onKey))
</script>

<style>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: rgb(5 9 20 / 0.9);
  backdrop-filter: blur(10px);
}

.lightbox-figure {
  grid-column: 2;
  margin: 0;
  display: grid;
  justify-items: center;
  gap: 14px;
}

.lightbox-figure img {
  max-height: 78vh;
  max-width: 100%;
  border-radius: 14px;
  object-fit: contain;
  animation: lightbox-pop 0.45s var(--ease-out);
}

.lightbox-figure figcaption {
  display: flex;
  gap: 16px;
  color: #eef3ff;
  font-size: 0.9rem;
}

.lightbox-count {
  font-family: var(--font-mono);
  color: #8b97b5;
}

.lightbox-close,
.lightbox-nav {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.08);
  color: #fff;
  transition: background 0.3s;
}

.lightbox-close:hover,
.lightbox-nav:hover {
  background: var(--accent);
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
}

.lightbox-nav.prev {
  grid-column: 1;
}

.lightbox-nav.next {
  grid-column: 3;
}

@keyframes lightbox-pop {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s var(--ease);
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .lightbox {
    grid-template-columns: 1fr 1fr;
    padding: 16px;
  }

  .lightbox-figure {
    grid-column: 1 / -1;
    grid-row: 1;
  }

  .lightbox-nav.prev {
    grid-column: 1;
    grid-row: 2;
    justify-self: end;
  }

  .lightbox-nav.next {
    grid-column: 2;
    grid-row: 2;
  }
}
</style>
