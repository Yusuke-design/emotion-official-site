<script setup>
defineProps({
  label: { type: String, default: "" },
  title: { type: String, required: true },
  description: { type: String, default: "" },
});
</script>

<template>
  <section class="page-hero" aria-label="ページ紹介">
    <p v-if="label" class="section-label">{{ label }}</p>
    <h1>{{ title }}</h1>
    <p v-if="description" class="page-hero-description">{{ description }}</p>
  </section>
</template>

<style scoped>
.page-hero {
  min-height: 300px;
  padding: 76px clamp(22px, 8vw, 120px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 82% 48%, rgba(84, 44, 139, 0.28), transparent 38%),
    linear-gradient(120deg, #080812, #101020 65%, #090a15);
  border-bottom: 1px solid rgba(0, 229, 255, 0.18);
}

.page-hero .section-label {
  margin-bottom: 14px;
}

.page-hero h1 {
  margin: 0;
  color: #f7f5ff;
  font-family: Orbitron, sans-serif;
  font-size: clamp(38px, 7vw, 76px);
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.15;
  overflow-wrap: anywhere;
  text-shadow: 0 0 24px rgba(168, 85, 247, 0.24);
}

.page-hero-description {
  max-width: 680px;
  margin-top: 18px;
  color: #c3c0d2;
  font-size: 14px;
  line-height: 2;
}

@media (max-width: 600px) {
  .page-hero {
    min-height: 250px;
    padding-top: 58px;
    padding-bottom: 58px;
  }
}
</style>
