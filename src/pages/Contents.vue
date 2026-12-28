<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import homeMainImage from "../../images/home-main.png";
import newGenerationImage from "../../images/new-generation.png";
import dreamCityTokyoImage from "../../images/dream-city-tokyo.png";
import takeItEasyImage from "../../images/take-it-easy.png";
import cocoImage from "../../images/coco.png";
import kyoyaImage from "../../images/kyoya.png";
import welcomeImage from "../../images/welcome.png";

const activeCategory = ref("all");
const revealReady = ref(false);
const categories = ["all", "music", "video", "manga", "character", "column"];
const contents = [
  {
    category: "music",
    image: newGenerationImage,
    imageAlt: "NEW GENERATION ジャケット",
    title: "NEW GENERATION",
    description: "AIと人間の想いが交差する、EMOTiONのオリジナル楽曲。",
    href: "https://youtu.be/NwIukADI6XM",
    linkLabel: "VIEW CONTENT",
  },
  {
    category: "music",
    image: dreamCityTokyoImage,
    imageAlt: "DreamCityTokyo ジャケット",
    title: "DreamCityTokyo",
    description: "東京の夜景と、その街で描く夢をテーマにした楽曲。",
    href: "https://youtu.be/eaqEDLteQhg",
    linkLabel: "VIEW CONTENT",
  },
  {
    category: "music",
    image: takeItEasyImage,
    imageAlt: "TAKE IT EASY! ジャケット",
    title: "TAKE IT EASY!",
    description: "肩の力を抜いて楽しめる、軽やかなEMOTiONの一曲。",
    href: "https://youtu.be/cZLpq8C_p0k",
    linkLabel: "VIEW CONTENT",
  },
  {
    category: "video",
    image: homeMainImage,
    imageAlt: "EMOTiONメンバーのビジュアル",
    title: "YOUTUBE CHANNEL",
    description: "ミュージックビデオやEMOTiONの企画動画を公開。",
    href: "https://www.youtube.com/@EMOTiON-l2i-q7l",
    linkLabel: "WATCH CHANNEL",
  },
  {
    category: "video",
    image: cocoImage,
    imageAlt: "ショート動画に登場するCoCo",
    title: "YOUTUBE SHORTS",
    description: "メンバーの日常やEMOTiONのショート動画。",
    href: "https://www.youtube.com/@EMOTiON-l2i-q7l/shorts",
    linkLabel: "WATCH SHORTS",
    portrait: true,
  },
  {
    category: "character",
    image: null,
    imageAlt: "キャラクター CoCo と KYOYA",
    title: "CoCo & KYOYA",
    description: "個性豊かなキャラクターたちのプロフィール。",
    href: "/vue.html?page=members",
    linkLabel: "MEET THE CHARACTERS",
    characters: [cocoImage, kyoyaImage],
  },
  {
    category: "column",
    image: welcomeImage,
    imageAlt: "EMOTiONの世界観を表すビジュアル",
    title: "EMOTiON NOTE",
    description: "制作のこと、メンバーの考えや日々の記録。",
    href: "https://note.com/ready_phlox6732",
    linkLabel: "READ ON NOTE",
  },
];
const visibleContents = computed(() => activeCategory.value === "all"
  ? contents
  : contents.filter((item) => item.category === activeCategory.value));
const showEmptyState = computed(() => activeCategory.value === "manga" || visibleContents.value.length === 0);
const revealElements = ref([]);
const featuredElement = ref(null);
let revealObserver;

function setActiveCategory(category) {
  activeCategory.value = category;
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  revealReady.value = true;
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  [featuredElement.value, ...revealElements.value].filter(Boolean).forEach((element) => revealObserver.observe(element));
});

onBeforeUnmount(() => revealObserver?.disconnect());
</script>

<template>
  <div class="contents-page" :class="{ 'contents-js-ready': revealReady }">
    <Header current-page="contents" />

    <main>
      <section class="contents-hero" aria-labelledby="contents-title">
        <div class="contents-hero-inner">
          <p class="section-label">05 / OUR UNIVERSE</p>
          <h1 id="contents-title">EXPLORE<br /><span>EMOTiON.</span></h1>
          <p class="contents-hero-description">音楽、映像、漫画、キャラクター。<br />EMOTiONが生み出すさまざまな作品を楽しもう。</p>
          <a class="contents-hero-link" href="#library">BROWSE THE LIBRARY <span aria-hidden="true">↓</span></a>
        </div>
        <div class="contents-hero-art" aria-hidden="true">
          <div class="contents-hero-ring"></div>
          <img :src="homeMainImage" alt="" fetchpriority="high" />
          <span>EMOTiON / CONTENTS ARCHIVE</span>
        </div>
      </section>

      <section class="contents-featured-section" aria-labelledby="featured-title">
        <div class="contents-section-heading">
          <div><p class="section-label">02 / FEATURED CONTENT</p><h2 id="featured-title">IN THE SPOTLIGHT.</h2></div>
          <p>いま注目してほしい、EMOTiONのオリジナル楽曲。</p>
        </div>
        <a
          ref="featuredElement"
          class="contents-featured contents-reveal"
          href="https://youtu.be/NwIukADI6XM"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="NEW GENERATION ミュージックビデオをYouTubeで見る"
        >
          <div class="contents-featured-art"><img :src="newGenerationImage" alt="NEW GENERATION ジャケット" /><span class="contents-play" aria-hidden="true">▶</span></div>
          <div class="contents-featured-copy">
            <span class="contents-category">MUSIC / OFFICIAL MUSIC VIDEO</span>
            <h3>NEW GENERATION</h3>
            <p>新しい時代を切り拓く。AIと人間の想いが交差する、EMOTiONのオリジナル楽曲。</p>
            <span class="contents-cta">WATCH ON YOUTUBE <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </section>

      <section class="contents-library-section" id="library" aria-labelledby="library-title">
        <div class="contents-section-heading contents-library-heading">
          <div><p class="section-label">03 / CONTENT LIBRARY</p><h2 id="library-title">FIND YOUR CONTENT.</h2></div>
          <p>カテゴリーから、気になる作品やチャンネルを探す。</p>
        </div>

        <div class="contents-filters" role="group" aria-label="コンテンツカテゴリー">
          <button
            v-for="category in categories"
            :key="category"
            class="contents-filter"
            :class="{ 'is-active': activeCategory === category }"
            type="button"
            :aria-pressed="activeCategory === category"
            @click="setActiveCategory(category)"
          >{{ category.toUpperCase() }}</button>
        </div>

        <div class="contents-library-grid" id="contentsLibrary">
          <a
            v-for="content in contents"
            :key="content.title"
            ref="revealElements"
            class="library-card contents-reveal"
            v-show="activeCategory === 'all' || activeCategory === content.category"
            :href="content.href"
            :target="content.href.startsWith('http') ? '_blank' : undefined"
            :rel="content.href.startsWith('http') ? 'noopener noreferrer' : undefined"
          >
            <div
              class="library-card-image"
              :class="{
                'library-card-image-portrait': content.portrait,
                'library-card-image-characters': content.characters,
              }"
              :aria-label="content.characters ? content.imageAlt : undefined"
            >
              <template v-if="content.characters">
                <img v-for="(characterImage, index) in content.characters" :key="index" :src="characterImage" alt="" loading="lazy" />
              </template>
              <img v-else :src="content.image" :alt="content.imageAlt" loading="lazy" />
              <span class="library-card-arrow" aria-hidden="true">{{ content.characters ? "→" : "↗" }}</span>
            </div>
            <div class="library-card-copy">
              <span class="library-card-category">{{ content.category.toUpperCase() }}{{ content.portrait ? " / SHORTS" : "" }}</span>
              <h3>{{ content.title }}</h3>
              <p>{{ content.description }}</p>
              <span class="library-card-link">{{ content.linkLabel }} <span aria-hidden="true">{{ content.characters ? "→" : "↗" }}</span></span>
            </div>
          </a>
        </div>
        <p v-if="showEmptyState" class="contents-empty" role="status">現在公開中のMANGAコンテンツはありません。</p>
      </section>

      <section class="contents-follow-section" aria-labelledby="follow-title">
        <div class="contents-follow-copy">
          <p class="section-label">04 / FOLLOW EMOTiON</p>
          <h2 id="follow-title">STAY<br /><span>CONNECTED.</span></h2>
          <p>Follow our journey and discover the world of EMOTiON.</p>
        </div>
        <div class="contents-social-links" aria-label="EMOTiON公式SNS">
          <a href="https://x.com/mafuyu91228496" target="_blank" rel="noopener noreferrer"><span>X</span><strong>FOLLOW ON X</strong><span aria-hidden="true">↗</span></a>
          <a href="https://www.instagram.com/emotion77334/" target="_blank" rel="noopener noreferrer"><span>IG</span><strong>INSTAGRAM</strong><span aria-hidden="true">↗</span></a>
          <a href="https://www.tiktok.com/@mafuyu12340?_r=1&amp;_t=ZS-9BdjiQWvA1t" target="_blank" rel="noopener noreferrer"><span>TT</span><strong>TIKTOK</strong><span aria-hidden="true">↗</span></a>
          <a href="https://www.youtube.com/@EMOTiON-l2i-q7l" target="_blank" rel="noopener noreferrer"><span>YT</span><strong>YOUTUBE</strong><span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>

    <Footer copyright="© 2026 EMOTiON. ALL RIGHTS RESERVED." />
  </div>
</template>
