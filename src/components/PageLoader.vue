<script setup>
import { computed } from "vue";

const props = defineProps({
  visible: { type: Boolean, default: false },
  status: { type: String, default: "SYSTEM LOADING..." },
  progress: { type: Number, default: 0 },
});

const safeProgress = computed(() => Math.min(100, Math.max(0, Math.round(props.progress))));
</script>

<template>
  <div
    class="page-loader"
    :class="{ active: visible }"
    :aria-hidden="!visible"
    :aria-busy="visible"
  >
    <div class="loader-content" role="status" aria-live="polite">
      <p class="loader-status">{{ status }}</p>
      <div
        class="loader-bar"
        role="progressbar"
        :aria-valuenow="safeProgress"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="status"
      >
        <div class="loader-progress" :style="{ width: `${safeProgress}%` }"></div>
      </div>
      <p class="loader-percent">{{ safeProgress }}%</p>
    </div>
  </div>
</template>
