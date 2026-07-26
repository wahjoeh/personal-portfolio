<template>
  <header class="navbar" :class="{ scrolled: isScrolled }">
    <!-- =======================
         LOGO
    ======================== -->
    <div class="navbar-left">
      <RouterLink to="/" class="logo">
        <div class="logo-icon">
          <i class="fa-solid fa-code"></i>
        </div>

        <div class="logo-text">
          <span>Wahyu Hendrawan</span>
        </div>
      </RouterLink>
    </div>

    <!-- =======================
         DESKTOP MENU
    ======================== -->
    <nav class="navbar-center">
      <RouterLink
        v-for="item in menu"
        :key="item.path"
        :to="item.path"
        class="nav-link"
        :class="{ active: route.path === item.path }"
      >
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- =======================
         RIGHT
    ======================== -->
    <div class="navbar-right">

      <button class="circle-btn" @click="openSearch">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>

      <button
        class="circle-btn"
        @click="toggleTheme"
      >
        <i
          :class="
            darkMode
              ? 'fa-regular fa-sun'
              : 'fa-regular fa-moon'
          "
        ></i>
      </button>

    </div>

    <!-- =======================
         MOBILE BUTTON
    ======================== -->

    <button
      class="mobile-menu-btn"
      @click="showMenu = !showMenu"
    >
      <i class="fa-solid fa-bars"></i>
    </button>

    <!-- =======================
         MOBILE MENU
    ======================== -->

    <transition name="mobile">

      <div
        class="mobile-menu"
        v-if="showMenu"
      >

        <RouterLink
          v-for="item in menu"
          :key="item.path"
          :to="item.path"
          @click="showMenu = false"
        >

          <i :class="item.icon"></i>

          {{ item.label }}

        </RouterLink>

      </div>

    </transition>

    <!-- =======================
         SEARCH OVERLAY
    ======================== -->

    <transition name="search-fade">
      <div
        v-if="searchOpen"
        class="search-overlay"
        @click.self="closeSearch"
      >
        <div class="search-panel">
          <div class="search-input-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>

            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="text"
              placeholder="Search pages... (Skills, Projects, Experience...)"
              @keydown.esc="closeSearch"
              @keydown.enter="goToFirstResult"
              @keydown.down.prevent="moveSelection(1)"
              @keydown.up.prevent="moveSelection(-1)"
            >

            <button class="search-close" @click="closeSearch">
              <i class="fa-solid fa-xmark"></i>
            </button>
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
              <div class="search-result-icon">
                <i :class="item.icon"></i>
              </div>

              <div class="search-result-text">
                <strong>{{ item.label }}</strong>
                <span>{{ item.description }}</span>
              </div>

              <i class="fa-solid fa-arrow-right search-result-arrow"></i>
            </RouterLink>

            <p v-if="searchQuery && searchResults.length === 0" class="search-empty">
              No pages found for "{{ searchQuery }}"
            </p>
          </div>
        </div>
      </div>
    </transition>

  </header>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from "vue"
import { RouterLink, useRoute, useRouter } from "vue-router"

const route = useRoute()
const router = useRouter()

const showMenu = ref(false)
const darkMode = ref(false)
const isScrolled = ref(false)

const menu = [

  {
    label: "Skills",
    path: "/skills",
    icon: "fa-solid fa-code"
  },

  {
    label: "Projects",
    path: "/projects",
    icon: "fa-solid fa-layer-group"
  },

  {
    label: "Experience",
    path: "/experience",
    icon: "fa-solid fa-briefcase"
  },

  {
    label: "Organization",
    path: "/organization",
    icon: "fa-solid fa-users"
  },

  {
    label: "Education",
    path: "/education",
    icon: "fa-solid fa-graduation-cap"
  },

  {
    label: "Contact",
    path: "/contact",
    icon: "fa-solid fa-envelope"
  }

]

/* ======================================================
   SEARCH
====================================================== */

const searchOpen = ref(false)
const searchQuery = ref("")
const searchInputRef = ref(null)
const selectedIndex = ref(0)

/* Index halaman + kata kunci yang bisa dicari.
   Tambahkan kata kunci baru di sini kalau kontennya berubah. */
const searchIndex = [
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
    description: "TEP Exercise, TKA InfiEdu, TOEFL InfiEdu",
    keywords: [
      "projects", "project", "tep exercise", "tka infiedu", "toefl infiedu",
      "toefl", "toefl itp", "vue", "firebase", "vite", "cbt"
    ]
  },
  {
    label: "Experience",
    path: "/experience",
    icon: "fa-solid fa-briefcase",
    description: "Teaching & administration work experience",
    keywords: [
      "experience", "infinity education", "wijaya putra", "ketintang",
      "nis indonesia", "teacher", "administration", "tutor", "english teacher"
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
      "universitas terbuka", "open university", "sma", "senior high school"
    ]
  },
  {
    label: "Contact",
    path: "/contact",
    icon: "fa-solid fa-envelope",
    description: "WhatsApp, Instagram & Telegram",
    keywords: [
      "contact", "whatsapp", "instagram", "telegram", "email", "reach out"
    ]
  }
]

const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()

  if (!q) return searchIndex

  return searchIndex.filter((item) => {
    if (item.label.toLowerCase().includes(q)) return true
    return item.keywords.some((keyword) => keyword.includes(q))
  })
})

const openSearch = () => {
  searchOpen.value = true
  searchQuery.value = ""
  selectedIndex.value = 0

  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const closeSearch = () => {
  searchOpen.value = false
}

const moveSelection = (dir) => {
  const max = searchResults.value.length - 1
  if (max < 0) return

  selectedIndex.value = Math.min(Math.max(selectedIndex.value + dir, 0), max)
}

const goToFirstResult = () => {
  const target = searchResults.value[selectedIndex.value]
  if (!target) return

  router.push(target.path)
  closeSearch()
}

const handleGlobalShortcut = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault()
    openSearch()
  }
}

const toggleTheme = () => {

  darkMode.value = !darkMode.value

  document.body.classList.toggle("dark")

}

const handleScroll = () => {

  isScrolled.value = window.scrollY > 20

}

onMounted(() => {

  window.addEventListener("scroll", handleScroll)
  window.addEventListener("keydown", handleGlobalShortcut)

  handleScroll()

})

onBeforeUnmount(() => {

  window.removeEventListener("scroll", handleScroll)
  window.removeEventListener("keydown", handleGlobalShortcut)

})
</script>