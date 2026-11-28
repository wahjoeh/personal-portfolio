import { reactive } from "vue"

/* Shared lightbox state — one <Lightbox /> lives in App.vue */
const state = reactive({
  open: false,
  images: [],
  index: 0,
  caption: ""
})

export function useLightbox() {
  const openLightbox = (images, index = 0, caption = "") => {
    state.images = images
    state.index = index
    state.caption = caption
    state.open = true
  }

  const closeLightbox = () => {
    state.open = false
  }

  const step = (dir) => {
    const n = state.images.length
    if (!n) return
    state.index = (state.index + dir + n) % n
  }

  return { state, openLightbox, closeLightbox, step }
}
