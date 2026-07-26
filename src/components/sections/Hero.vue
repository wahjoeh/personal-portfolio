<template>

<section class="hero" id="home">

    <!-- LEFT -->

    <div class="hero-left">

        <h1>
            Hi,
            <br>
            I'm
            <span>Wahyu</span>
        </h1>

        <h2 class="typing-title">

        {{ currentProfession }}

        <span class="cursor">|</span>

        </h2>

        <p class="hero-description">

            I am passionate about creating engaging learning experiences,
            developing educational technology,
            and designing modern digital products.
            My work combines education,
            technology,
            and creativity to deliver meaningful solutions.

        </p>

        <div class="hero-links">

            <a
                href="https://github.com/USERNAME"
                target="_blank"
                class="link-card github-card"
            >
                <i class="fa-brands fa-github"></i>
                <strong>GitHub</strong>
            </a>

            <a
                href="https://www.linkedin.com/in/wahyu-hendrawan-994b9029a/"
                target="_blank"
                class="link-card linkedin-card"
            >
                <i class="fa-brands fa-linkedin"></i>
                <strong>LinkedIn</strong>
            </a>

            <a
                href="/Wahyu-Hendrawan-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="link-card cv-card"
            >

                <i class="fa-solid fa-file-arrow-down"></i>

                <strong>View CV</strong>

            </a>

        </div>

        <!-- STATS -->

        <div class="hero-stats">

            <div class="stat-card">

                <i class="fa-solid fa-folder-open"></i>

                <div>

                    <h3>{{ stats[0].current }}+</h3>

                    <p>Projects</p>

                </div>

            </div>

            <div class="stat-card">

                <i class="fa-solid fa-graduation-cap"></i>

                <div>

                    <h3>{{ stats[1].current }}+</h3>

                    <p>Teaching</p>

                </div>

            </div>

            <div class="stat-card">

                <i class="fa-solid fa-award"></i>

                <div>

                    <h3>{{ stats[2].current }}+</h3>

                    <p>Certificates</p>

                </div>

            </div>

        </div>

    </div>

    <!-- CENTER -->

    <div class="hero-center">

        <div class="photo-background">

            <div class="circle one"></div>

            <div class="circle two"></div>

            <div class="circle three"></div>

        </div>

        <div class="photo-card">

            <img
                src="@/assets/images/profile.png"
                alt="profile"
                class="hero-photo"
            >

        </div>

        <div class="floating-card top">

            <i class="fa-solid fa-code"></i>

            <div>

                <strong>Web Development</strong>

                <p>Vue • Vite</p>

            </div>

        </div>

        <div class="floating-card bottom">

            <i class="fa-solid fa-book-open"></i>

            <div>

                <strong>English Education</strong>

                <p>Research & Teaching</p>

            </div>

        </div>

    </div>

    <!-- RIGHT -->

    <div class="hero-right">

        <div class="project-window">

            <div class="browser-header">

                <div class="browser-dot red"></div>

                <div class="browser-dot yellow"></div>

                <div class="browser-dot green"></div>

                <span>

                    tepexercise.vercel.app

                </span>

            </div>

            <img
                src="@/assets/images/project.png"
                class="project-image"
            >

            <div class="project-content">

                <small>
                    FEATURED PROJECT
                </small>

                <h3>

                    TEP Exercise

                </h3>

                <p>

                    TOEFL ITP Simulation Platform
                    with Listening,
                    Structure,
                    Reading,
                    Analytics,
                    and Modern Dashboard.

                </p>

                <div class="project-tags">

                    <span>Vue</span>

                    <span>Firebase</span>

                    <span>CSS</span>

                </div>

                <a href="https://tepexercise.vercel.app/" target="_blank" class="project-link">

                    Visit Website

                    <i class="fa-solid fa-arrow-right"></i>

                </a>

            </div>

        </div>

    </div>

</section>

</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

const professions = [
  "English Educator",
  "UI Designer",
  "Researcher",
  "Web Developer"
]

const currentProfession = ref("")
const professionIndex = ref(0)
const charIndex = ref(0)

let typingInterval = null
let deleteInterval = null

const typeEffect = () => {

  const word = professions[professionIndex.value]

  typingInterval = setInterval(() => {

    if (charIndex.value < word.length) {

      currentProfession.value += word[charIndex.value]
      charIndex.value++

    } else {

      clearInterval(typingInterval)

      setTimeout(deleteEffect, 1800)

    }

  }, 80)

}

const deleteEffect = () => {

  deleteInterval = setInterval(() => {

    if (currentProfession.value.length > 0) {

      currentProfession.value =
        currentProfession.value.slice(0, -1)

    } else {

      clearInterval(deleteInterval)

      professionIndex.value++

      if (professionIndex.value >= professions.length) {

        professionIndex.value = 0

      }

      charIndex.value = 0

      typeEffect()

    }

  }, 40)

}

const stats = ref([
  {
    title: "Projects",
    value: 5,
    current: 0
  },
  {
    title: "Teaching",
    value: 5,
    current: 0
  },
  {
    title: "Certificates",
    value: 10,
    current: 0
  }
])

const animateCounter = () => {

  stats.value.forEach(stat => {

    let start = 0

    const timer = setInterval(() => {

      start++

      stat.current = start

      if (start >= stat.value) {

        clearInterval(timer)

      }

    }, 50)

  })

}

const scrollY = ref(0)

const handleScroll = () => {

  scrollY.value = window.scrollY

}

onMounted(() => {

  typeEffect()

  animateCounter()

  window.addEventListener("scroll", handleScroll)

})

onBeforeUnmount(() => {

  window.removeEventListener("scroll", handleScroll)

  clearInterval(typingInterval)

  clearInterval(deleteInterval)

})
</script>