<script setup>
const props = defineProps({
  title: { type: String, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, default: "" },
  href: { type: String, default: "" },
  number: { type: [String, Number], default: "" },
  description: { type: String, default: "EMOTiON ORIGINAL TRACK" },
  actionLabel: { type: String, default: "▶ WATCH ON YOUTUBE ↗" },
});
</script>

<template>
  <a v-if="props.href" :href="props.href" class="discography-item" target="_blank" rel="noopener noreferrer">
    <img :src="props.image" :alt="props.imageAlt || props.title" loading="lazy" />
    <span v-if="props.number !== ''">{{ String(props.number).padStart(2, "0") }}</span>
    <div>
      <h3>{{ props.title }}</h3>
      <p>{{ props.description }}</p>
    </div>
    <span>{{ props.actionLabel }}</span>
  </a>
  <article v-else class="discography-item">
    <img :src="props.image" :alt="props.imageAlt || props.title" loading="lazy" />
    <span v-if="props.number !== ''">{{ String(props.number).padStart(2, "0") }}</span>
    <div>
      <h3>{{ props.title }}</h3>
      <p>{{ props.description }}</p>
    </div>
    <span>{{ props.actionLabel }}</span>
  </article>
</template>
