<script setup>
defineProps({
  label: { type: String, default: "" },
  title: { type: String, required: true },
  description: { type: String, default: "" },
});
</script>

<template>
  <div class="section-heading">
    <p v-if="label" class="section-label">{{ label }}</p>
    <h2>{{ title }}</h2>
    <p v-if="description" class="section-heading-description">{{ description }}</p>
  </div>
</template>

<style scoped>
.section-heading {
  margin-bottom: 28px;
}

.section-heading .section-label {
  margin-bottom: 12px;
}

.section-heading h2 {
  margin: 0;
  color: var(--white);
  font-family: Orbitron, sans-serif;
  font-size: clamp(24px, 4vw, 39px);
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.35;
  overflow-wrap: anywhere;
  text-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
}

.section-heading-description {
  max-width: 760px;
  margin-top: 12px;
  color: #c3c0d2;
  font-size: 13px;
  line-height: 1.9;
}
</style>
