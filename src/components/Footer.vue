<script setup>
const props = defineProps({
  copyright: {
    type: String,
    default: "© 2026 EMOTiON. ALL RIGHTS RESERVED.",
  },
  links: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <footer>
    <div class="footer-copyright"><slot>{{ props.copyright }}</slot></div>
    <nav v-if="props.links.length" class="footer-links" aria-label="フッターリンク">
      <a v-for="link in props.links" :key="`${link.href}-${link.label}`" :href="link.href">
        {{ link.label }}
      </a>
    </nav>
  </footer>
</template>
