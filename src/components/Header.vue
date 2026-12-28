<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps({
  logo: {
    type: String,
    default: "EMOTiON",
  },
  logoHref: {
    type: String,
    default: "/vue.html",
  },
  currentPage: {
    type: String,
    default: "",
  },
  items: {
    type: Array,
    default: () => [
      { href: "/vue.html", label: "01 / HOME", page: "home" },
      { href: "/vue.html?page=about", label: "02 / ABOUT", page: "about" },
      { href: "/vue.html?page=members", label: "03 / MEMBERS", page: "members" },
      { href: "/vue.html?page=music", label: "04 / MUSIC", page: "music" },
      { href: "/vue.html?page=contents", label: "05 / CONTENTS", page: "contents" },
      { href: "/vue.html?page=diagnosis", label: "06 / PERSONALITY DIAGNOSIS", page: "diagnosis" },
      { href: "/vue.html?page=shop", label: "07 / SHOP", page: "shop" },
      { href: "/vue.html?page=contact", label: "08 / CONTACT", page: "contact" },
    ],
  },
});

const isOpen = ref(false);

function closeMenu() {
  isOpen.value = false;
}

function onKeydown(event) {
  if (event.key === "Escape") closeMenu();
}

onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
watch(isOpen, (open) => {
  document.body.classList.toggle("drawer-open", open);
});
onBeforeUnmount(() => document.body.classList.remove("drawer-open"));
</script>

<template>
  <header class="vue-site-header">
    <a :href="props.logoHref" class="logo">{{ props.logo }}</a>

    <button
      class="menu-toggle"
      :class="{ active: isOpen }"
      type="button"
      :aria-label="isOpen ? 'メニューを閉じる' : 'メニューを開く'"
      :aria-expanded="isOpen"
      aria-controls="globalNav"
      @click="isOpen = !isOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav id="globalNav" :class="{ active: isOpen }" aria-label="メインナビゲーション">
      <div class="drawer-title">NAVIGATION</div>
      <a
        v-for="item in props.items"
        :key="item.page"
        :href="item.href"
        :aria-current="props.currentPage === item.page ? 'page' : undefined"
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>

  <div
    class="drawer-backdrop"
    :class="{ active: isOpen }"
    aria-hidden="true"
    @click="closeMenu"
  ></div>
</template>
