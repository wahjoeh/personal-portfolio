<template>
  <header class="page-header">
    <div class="container">
      <div class="page-header-top" v-reveal>
        <span class="eyebrow">{{ eyebrow }}</span>
        <span class="page-header-index">{{ index }}</span>
      </div>

      <h1 v-reveal="80">
        <slot name="title" />
      </h1>

      <p v-if="$slots.default" v-reveal="160">
        <slot />
      </p>
    </div>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  index: { type: String, default: "" }
})
</script>
