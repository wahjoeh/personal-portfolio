<template>
  <section class="contact" id="contact">
    <div class="section-title">
      <span>Contact</span>
      <h2>Let's Connect</h2>
      <p>
        Have a question, collaboration idea, or just want to say hi?
        Reach out through any of the channels below, I usually reply
        pretty quickly.
      </p>
    </div>

    <div class="contact-container">
      <a
        v-for="contact in contacts"
        :key="contact.name"
        :href="contact.link"
        target="_blank"
        rel="noopener noreferrer"
        class="contact-card"
        :class="contact.className"
      >
        <div class="contact-icon">
          <i :class="contact.icon"></i>
        </div>

        <div class="contact-info">
          <h3>{{ contact.name }}</h3>
          <p>{{ contact.handle }}</p>
        </div>

        <i class="fa-solid fa-arrow-up-right-from-square contact-arrow"></i>
      </a>
    </div>
  </section>
</template>

<script setup>
/* ======================================================
   CONTACTS
   Ganti "link" dan "handle" sesuai akun kamu.
====================================================== */

const contacts = [
  {
    name: "WhatsApp",
    handle: "+62 851-5605-6084",
    link: "https://wa.me/6285156056084",
    icon: "fa-brands fa-whatsapp",
    className: "whatsapp"
  },
  {
    name: "Instagram",
    handle: "@wahjoeh",
    link: "https://instagram.com/wahjoeh",
    icon: "fa-brands fa-instagram",
    className: "instagram"
  },
  {
    name: "Telegram",
    handle: "@wahjoeh",
    link: "https://t.me/wahjoeh",
    icon: "fa-brands fa-telegram",
    className: "telegram"
  }
]
</script>