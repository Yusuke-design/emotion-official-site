<script setup>
const props = defineProps({
  title: { type: String, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, default: "" },
  href: { type: String, required: true },
  description: { type: String, default: "" },
  collection: { type: String, default: "EMOTiON ORIGINALS" },
  category: { type: String, default: "GOODS" },
  specification: { type: String, default: "" },
  productNumber: { type: [String, Number], default: "" },
  buyLabel: { type: String, default: "SUZURIで購入する" },
  imageClass: { type: String, default: "" },
  visualMark: { type: String, default: "" },
});
</script>

<template>
  <article class="shop-product-card preview-product-card">
    <div class="shop-product-visual has-product-photo">
      <div class="shop-photo-crop" :class="props.imageClass">
        <img class="shop-product-photo" :src="props.image" :alt="props.imageAlt || props.title" loading="lazy" />
      </div>
      <span v-if="props.productNumber !== ''" class="shop-product-no">ITEM {{ props.productNumber }}</span>
      <span class="shop-product-mark" aria-hidden="true">{{ props.visualMark || `EMOTiON / ${props.category}` }}</span>
    </div>
    <div class="shop-product-info">
      <p class="shop-product-collection">{{ props.collection }} <span>{{ props.category }}</span></p>
      <h3>{{ props.title }}</h3>
      <p class="shop-product-description">{{ props.description }}</p>
      <p v-if="props.specification" class="shop-product-spec">{{ props.specification }}</p>
      <a class="shop-buy-button" :href="props.href" target="_blank" rel="noopener noreferrer">
        {{ props.buyLabel }} <span aria-hidden="true">↗</span>
      </a>
      <span class="shop-external-note">EXTERNAL STORE / SUZURI</span>
    </div>
  </article>
</template>

<style scoped>
.preview-product-card {
  --shop-line: rgba(176, 163, 216, 0.16);
}
</style>
