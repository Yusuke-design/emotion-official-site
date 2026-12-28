<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import CharacterCard from "./components/CharacterCard.vue";
import CommonButton from "./components/CommonButton.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import MusicCard from "./components/MusicCard.vue";
import Home from "./pages/Home.vue";
import About from "./pages/About.vue";
import Contents from "./pages/Contents.vue";
import Members from "./pages/Members.vue";
import Music from "./pages/Music.vue";
import Shop from "./pages/Shop.vue";
import Diagnosis from "./pages/Diagnosis.vue";
import Contact from "./pages/Contact.vue";
import PageHero from "./components/PageHero.vue";
import PageLoader from "./components/PageLoader.vue";
import ProductCard from "./components/ProductCard.vue";
import SectionHeading from "./components/SectionHeading.vue";
import cocoImage from "../images/coco.png";
import kyoyaImage from "../images/kyoya.png";
import newGenerationImage from "../images/new-generation.png";
import takeItEasyImage from "../images/take-it-easy.png";
import tumblerImage from "../assets/shop/tumbler.png";
import tshirtImage from "../assets/shop/emotion-tshirt.png";

const loaderVisible = ref(false);
const previewPage = new URLSearchParams(window.location.search).get("page");
const showMusicPreview = previewPage === "music";
const showMembersPreview = previewPage === "members";
const showAboutPreview = previewPage === "about";
const showContentsPreview = previewPage === "contents";
const showShopPreview = previewPage === "shop";
const showDiagnosisPreview = previewPage === "diagnosis";
const showContactPreview = previewPage === "contact";
const showComponentPreview = previewPage === "components";
onMounted(() => {
  document.title = showMusicPreview
    ? "MUSIC | EMOTiON OFFICIAL"
    : showMembersPreview
      ? "MEMBERS | EMOTiON OFFICIAL"
      : showAboutPreview
        ? "ABOUT | EMOTiON OFFICIAL"
        : showContentsPreview
          ? "CONTENTS LIBRARY | EMOTiON"
          : showShopPreview
            ? "OFFICIAL STORE | EMOTiON"
            : showDiagnosisPreview
              ? "EMOTiON性格診断 | EMOTiON OFFICIAL"
              : showContactPreview
                ? "CONTACT | EMOTiON"
                : showComponentPreview
                  ? "EMOTiON | Vue Preview"
                  : "EMOTiON OFFICIAL";
});
let loaderTimer;

function previewLoader() {
  window.clearTimeout(loaderTimer);
  loaderVisible.value = true;
  loaderTimer = window.setTimeout(() => {
    loaderVisible.value = false;
  }, 1800);
}

onBeforeUnmount(() => window.clearTimeout(loaderTimer));

const characters = [
  {
    name: "KYOYA",
    role: "正統派担当 / 真面目・堅実・誠実",
    description: "冷静な視点と探究心で、EMOTiONの世界を支える。",
    image: kyoyaImage,
    theme: "kyoya",
  },
  {
    name: "CoCo",
    role: "盛り上げ担当 / 明るく自由奔放",
    description: "音楽や企画を通して、みんなに笑顔を届ける。",
    image: cocoImage,
    theme: "coco",
  },
];

const music = [
  { title: "NEW GENERATION", image: newGenerationImage, number: 1, href: "https://youtu.be/NwIukADI6XM" },
  { title: "TAKE IT EASY!", image: takeItEasyImage, number: 2, href: "https://youtu.be/cZLpq8C_p0k" },
];

const products = [
  {
    title: "CoCoのサーモタンブラー",
    image: tumblerImage,
    href: "https://suzuri.jp/mafuyu91228496/21857941/thermo-tumbler/360ml/white",
    collection: "COCO COLLECTION",
    category: "DRINKWARE",
    specification: "サーモタンブラー 360ml / WHITE",
    description: "CoCoの遊び心を、いつもの一杯に。",
    productNumber: 1,
  },
  {
    title: "EMOTiON オリジナルTシャツ",
    image: tshirtImage,
    href: "https://suzuri.jp/mafuyu91228496/21907196/t-shirt/s/black",
    collection: "EMOTiON ORIGINALS",
    category: "APPAREL",
    specification: "Tシャツ / BLACK",
    description: "胸元にEMOTiONロゴをプリントしたブラックTシャツ。",
    productNumber: 2,
  },
];
</script>

<template>
  <Music v-if="showMusicPreview" />
  <Members v-else-if="showMembersPreview" />
  <About v-else-if="showAboutPreview" />
  <Contents v-else-if="showContentsPreview" />
  <Shop v-else-if="showShopPreview" />
  <Diagnosis v-else-if="showDiagnosisPreview" />
  <Contact v-else-if="showContactPreview" />
  <div v-else-if="showComponentPreview" class="preview-shell">
    <Header />

    <PageHero
      label="COMPONENT LIBRARY / EMOTiON"
      title="COMMON COMPONENTS"
      description="Vueの共通部品を、既存サイトのデザインに合わせて確認できます。"
    />

    <main class="component-showcase">
      <section class="component-demo-section" aria-labelledby="heading-demo-title">
        <p class="component-demo-label">01 / PAGE INTRO</p>
        <SectionHeading
          id="heading-demo-title"
          label="SHARED SECTION HEADING"
          title="ONE DESIGN. MANY PAGES."
          description="見出しのラベル、タイトル、説明をpropsから指定できます。"
        />
        <CommonButton href="/vue.html?page=contact" label="CONTACT EMOTiON" appearance="hero">
          <span aria-hidden="true">↗</span>
        </CommonButton>
        <CommonButton
          class="loader-preview-button"
          label="ローディング演出を確認"
          appearance="streaming"
          @click="previewLoader"
        />
      </section>

      <section class="component-demo-section" aria-labelledby="characters-title">
        <SectionHeading id="characters-title" label="02 / CHARACTER CARD" title="MEET THE MEMBERS." />
        <div class="component-demo-grid character-demo-grid">
          <CharacterCard v-for="character in characters" :key="character.name" v-bind="character" />
        </div>
      </section>

      <section class="component-demo-section" aria-labelledby="music-title">
        <SectionHeading id="music-title" label="03 / MUSIC CARD" title="ORIGINAL TRACKS." />
        <div class="discography-list">
          <MusicCard v-for="track in music" :key="track.title" v-bind="track" />
        </div>
      </section>

      <section class="component-demo-section" aria-labelledby="products-title">
        <SectionHeading id="products-title" label="04 / PRODUCT CARD" title="OFFICIAL GOODS." />
        <div class="component-demo-grid product-demo-grid">
          <ProductCard v-for="product in products" :key="product.title" v-bind="product" />
        </div>
      </section>
    </main>

    <Footer class="preview-footer" />
    <PageLoader :visible="loaderVisible" status="LOADING COMPONENT PREVIEW..." :progress="72" />
  </div>
  <div v-else class="home-shell">
    <Header current-page="home" />
    <Home />
    <Footer copyright="© 2026 EMOTiON OFFICIAL" />
    <PageLoader :visible="false" />
  </div>
</template>
