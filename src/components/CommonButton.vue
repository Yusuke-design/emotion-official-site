<script setup>
import { computed } from "vue";

const props = defineProps({
  label: { type: String, required: true },
  href: { type: String, default: "" },
  target: { type: String, default: "" },
  rel: { type: String, default: "" },
  appearance: { type: String, default: "hero", validator: (value) => ["hero", "streaming"].includes(value) },
  type: { type: String, default: "button" },
  disabled: { type: Boolean, default: false },
});
const emit = defineEmits(["click"]);

const tag = computed(() => props.href ? "a" : "button");
const safeRel = computed(() => props.target === "_blank" ? (props.rel || "noopener noreferrer") : props.rel);
</script>

<template>
  <component
    :is="tag"
    :href="href || undefined"
    :target="href ? (target || undefined) : undefined"
    :rel="href ? (safeRel || undefined) : undefined"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    :class="['common-button', appearance === 'streaming' ? 'streaming-button' : 'hero-button']"
    @click="emit('click', $event)"
  >
    {{ label }}
    <slot />
  </component>
</template>

<style scoped>
.common-button {
  appearance: none;
  background: transparent;
  cursor: pointer;
}

.common-button:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 4px;
}

.common-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
</style>
