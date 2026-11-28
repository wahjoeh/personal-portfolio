/* ======================================================
   v-reveal  → fade/slide in when scrolled into view
   Usage: v-reveal  or  v-reveal="120" (delay in ms)
====================================================== */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

let revealObserver = null

const getRevealObserver = () => {
  if (revealObserver) return revealObserver

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  )

  return revealObserver
}

export const reveal = {
  mounted(el, binding) {
    el.classList.add("reveal")

    if (binding.value) {
      el.style.setProperty("--reveal-delay", `${binding.value}ms`)
    }

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      el.classList.add("is-visible")
      return
    }

    getRevealObserver().observe(el)
  },

  unmounted(el) {
    revealObserver?.unobserve(el)
  }
}

/* ======================================================
   v-spotlight → radial glow that follows the pointer
====================================================== */

export const spotlight = {
  mounted(el) {
    el.classList.add("spotlight")

    el._spotlightMove = (e) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
      el.style.setProperty("--my", `${e.clientY - rect.top}px`)
    }

    el.addEventListener("pointermove", el._spotlightMove)
  },

  unmounted(el) {
    el.removeEventListener("pointermove", el._spotlightMove)
  }
}
