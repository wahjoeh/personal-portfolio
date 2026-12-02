<template>
  <header class="nav" :class="{ scrolled: isScrolled, 'menu-open': showMenu }">
    <div class="nav-inner container">
      <!-- LOGO -->
      <RouterLink to="/" class="nav-logo" aria-label="Wahyu Hendrawan — Home">
        <span class="nav-logo-mark">W</span>
        <span class="nav-logo-text">
          Wahyu Hendrawan
          <small>Educator · Developer</small>
        </span>
      </RouterLink>

      <!-- DESKTOP LINKS -->
      <nav class="nav-links" aria-label="Main">
        <RouterLink
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: route.path === item.path }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- ACTIONS -->
      <div class="nav-actions">
        <button class="nav-search" aria-label="Search pages" @click="openSearch">
          <i class="fa-solid fa-magnifying-glass"></i>
          <span>Search</span>
          <kbd>Ctrl K</kbd>
        </button>

        <button
          class="nav-icon"
          :aria-label="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Transition name="theme-icon" mode="out-in">
            <i v-if="darkMode" key="sun" class="fa-regular fa-sun"></i>
            <i v-else key="moon" class="fa-regular fa-moon"></i>
          </Transition>
        </button>

        <button
          class="nav-icon nav-burger"
          :aria-label="showMenu ? 'Close menu' : 'Open menu'"
          :aria-expanded="showMenu"
          @click="showMenu = !showMenu"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <!-- MOBILE MENU -->
    <Transition name="mobile">
      <div v-if="showMenu" class="mobile-menu">
        <nav class="container">
          <RouterLink
            v-for="(item, i) in navigation"
            :key="item.path"
            :to="item.path"
            class="mobile-link"
            :class="{ active: route.path === item.path }"
            :style="{ '--i': i }"
            @click="showMenu = false"
          >
            <small>0{{ i + 1 }}</small>
            {{ item.label }}
            <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>

          <div class="mobile-foot" :style="{ '--i': navigation.length }">
            <a :href="cvLink" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
              <i class="fa-solid fa-file-arrow-down"></i>
              Download CV
            </a>
          </div>
        </nav>
      </div>
    </Transition>

    <!-- SEARCH -->
    <Transition name="search-fade">
      <div v-if="searchOpen" class="search-overlay" @click.self="closeSearch">
        <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search pages">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="text"
              placeholder="Search pages… try “vue”, “toefl”, “unesa”"
              @keydown.esc="closeSearch"
              @keydown.enter="goToSelected"
              @keydown.down.prevent="moveSelection(1)"
              @keydown.up.prevent="moveSelection(-1)"
            >
            <kbd>Esc</kbd>
          </div>

          <div class="search-results">
            <RouterLink
              v-for="(item, index) in searchResults"
              :key="item.path"
              :to="item.path"
              class="search-result"
              :class="{ selected: index === selectedIndex }"
              @click="closeSearch"
              @mouseenter="selectedIndex = index"
            >
              <span class="search-result-icon"><i :class="item.icon"></i></span>
              <span class="search-result-text">
                <strong>{{ item.label }}</strong>
                <span>{{ item.description }}</span>
              </span>
              <i class="fa-solid fa-arrow-right search-result-arrow"></i>
            </RouterLink>

            <p v-if="searchQuery && searchResults.length === 0" class="search-empty">
              No pages found for “{{ searchQuery }}”
            </p>
          </div>

          <div class="search-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>Enter</kbd> open</span>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted, onBeforeUnmount } from "vue"
import { RouterLink, useRoute, useRouter } from "vue-router"
import { navigation, cvLink } from "@/data/site"

const route = useRoute()
const router = useRouter()

const showMenu = ref(false)
const isScrolled = ref(false)
const darkMode = ref(document.documentElement.getAttribute("data-theme") === "dark")

/* ======================================================
   THEME
====================================================== */

const toggleTheme = () => {
  darkMode.value = !darkMode.value
  const theme = darkMode.value ? "dark" : "light"
  document.documentElement.setAttribute("data-theme", theme)
  try {
    localStorage.setItem("theme", theme)
  } catch {
    /* storage unavailable — theme still applies for this visit */
  }
}

/* ======================================================
   SEARCH
   Add new keywords here when the content changes.
====================================================== */

const searchOpen = ref(false)
const searchQuery = ref("")
const searchInputRef = ref(null)
const selectedIndex = ref(0)

const searchIndex = [
  {
    label: "Home",
    path: "/",
    icon: "fa-solid fa-house",
    description: "Overview, highlights & selected work",
    keywords: ["home", "about", "wahyu", "hendrawan", "overview", "cv", "resume"]
  },
  {
    label: "Skills",
    path: "/skills",
    icon: "fa-solid fa-code",
    description: "Core competencies, technical skills & languages",
    keywords: [
      "skills", "vue", "javascript", "css", "firebase", "python",
      "r", "java", "programming", "communication", "leadership",
      "creativity", "assessment", "language", "english", "indonesian"
    ]
  },
  {
    label: "Projects",
    path: "/projects",
    icon: "fa-solid fa-layer-group",
    description: "TEXO (TEP Exercise Online), Night Warden, TKA InfiEdu, TOEFL InfiEdu",
    keywords: [
      "projects", "project", "texo", "tep exercise", "tka infiedu", "toefl infiedu",
      "night warden", "nightwarden", "game", "descriptive text", "canvas",
      "toefl", "toefl itp", "vue", "firebase", "supabase", "postgresql", "vite", "cbt",
      "study planner", "spaced repetition", "leaderboard"
    ]
  },
  {
    label: "Experience",
    path: "/experience",
    icon: "fa-solid fa-briefcase",
    description: "Teaching & administration work experience",
    keywords: [
      "experience", "infinity education", "wijaya putra", "ketintang",
      "nis indonesia", "teacher", "administration", "tutor", "english teacher",
      "kampus mengajar"
    ]
  },
  {
    label: "Organization",
    path: "/organization",
    icon: "fa-solid fa-users",
    description: "Organizational & leadership experience",
    keywords: [
      "organization", "ukm protocol", "academic mobility", "ambassador",
      "osis", "student association", "leadership", "chairman"
    ]
  },
  {
    label: "Education",
    path: "/education",
    icon: "fa-solid fa-graduation-cap",
    description: "Academic background & timeline",
    keywords: [
      "education", "unesa", "state university of surabaya",
      "universitas terbuka", "open university", "sma", "senior high school", "gpa"
    ]
  },
  {
    label: "Achievements",
    path: "/certifications",
    icon: "fa-solid fa-trophy",
    description: "TOEFL ITP 560, competition awards & recognition",
    keywords: [
      "certificates", "certification", "certificate", "toefl", "toefl itp", "itp", "ets", "560", "cefr", "b2",
      "english proficiency", "score", "sertifikat",
      "achievements", "awards", "award", "juara", "prestasi", "innovilleague",
      "essay", "esai", "udayana", "inovasi sains", "ambassador", "duta", "mbkm", "pmma"
    ]
  },
  {
    label: "Contact",
    path: "/contact",
    icon: "fa-solid fa-envelope",
    description: "WhatsApp, Telegram, Instagram & LinkedIn",
    keywords: [
      "contact", "whatsapp", "instagram", "telegram", "linkedin", "email", "reach out", "hire"
    ]
  }
]

const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return searchIndex

  return searchIndex.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((keyword) => keyword.includes(q))
  )
})

watch(searchQuery, () => {
  selectedIndex.value = 0
})

const openSearch = () => {
  showMenu.value = false
  searchOpen.value = true
  searchQuery.value = ""
  selectedIndex.value = 0
  nextTick(() => searchInputRef.value?.focus())
}

const closeSearch = () => {
  searchOpen.value = false
}

const moveSelection = (dir) => {
  const max = searchResults.value.length - 1
  if (max < 0) return
  selectedIndex.value = Math.min(Math.max(selectedIndex.value + dir, 0), max)
}

const goToSelected = () => {
  const target = searchResults.value[selectedIndex.value]
  if (!target) return
  router.push(target.path)
  closeSearch()
}

/* ======================================================
   GLOBAL LISTENERS
====================================================== */

const handleKeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault()
    searchOpen.value ? closeSearch() : openSearch()
  }
  if (e.key === "Escape") showMenu.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 12
}

watch(showMenu, (open) => {
  document.documentElement.style.overflow = open ? "hidden" : ""
})

watch(
  () => route.path,
  () => {
    showMenu.value = false
  }
)

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true })
  window.addEventListener("keydown", handleKeydown)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll)
  window.removeEventListener("keydown", handleKeydown)
})
</script>
