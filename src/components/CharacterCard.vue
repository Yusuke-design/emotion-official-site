<script setup>
const props = defineProps({
  name: { type: String, required: true },
  role: { type: String, default: "" },
  description: { type: String, default: "" },
  image: { type: String, required: true },
  imageAlt: { type: String, default: "" },
  href: { type: String, default: "members.html" },
  theme: { type: String, default: "coco", validator: (value) => ["coco", "kyoya"].includes(value) },
});
</script>

<template>
  <a :href="props.href" class="home-member-card" :class="`${props.theme}-home-card`">
    <div class="home-member-image">
      <img :src="props.image" :alt="props.imageAlt || props.name" loading="lazy" />
    </div>
    <div class="home-member-info">
      <h3>{{ props.name }}</h3>
      <p v-if="props.role" class="home-member-role">{{ props.role }}</p>
      <p v-if="props.description" class="home-member-description">{{ props.description }}</p>
      <span class="home-member-link">VIEW PROFILE ↗</span>
    </div>
  </a>
</template>
