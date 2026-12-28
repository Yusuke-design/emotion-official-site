<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import CharacterCard from "../components/CharacterCard.vue";
import CommonButton from "../components/CommonButton.vue";
import MusicCard from "../components/MusicCard.vue";
import ProductCard from "../components/ProductCard.vue";
import SectionHeading from "../components/SectionHeading.vue";
import cocoImage from "../../images/coco.png";
import homeImage from "../../images/home-main.png";
import kyoyaImage from "../../images/kyoya.png";
import newGenerationImage from "../../images/new-generation.png";
import welcomeImage from "../../images/welcome.png";
import hoodieImage from "../../assets/shop/emotion-hoodie.png";
import tshirtImage from "../../assets/shop/emotion-tshirt.png";

const openingVisible = ref(true);
const openingHidden = ref(false);
const openingStatus = ref("INITIALIZING SYSTEM...");
const openingMessage = ref("PLEASE WAIT...");
const openingProgress = ref(0);
const openingFinale = ref(false);
const welcomeShuttingDown = ref(false);
const welcomeHidden = ref(false);
const entering = ref(false);
const quoteIndex = ref(-1);
const quote = ref({ character: "CoCo", text: "小さな一歩だって、未来を変えるスタートだ！" });
const songs = ref([]);
const musicLoading = ref(true);
const musicError = ref("");
const quoteMessages = [
  { character: "CoCo", text: "小さな一歩だって、未来を変えるスタートだ！" },
  { character: "CoCo", text: "うまくいかない日も、明日の自分へのネタになる！" },
  { character: "CoCo", text: "好きって気持ちは最強のエネルギーだぜ！" },
  { character: "CoCo", text: "迷ったらワクワクするほうへ行ってみよう！" },
  { character: "CoCo", text: "君のペースで大丈夫。ちゃんと前に進んでる！" },
  { character: "CoCo", text: "笑顔ひとつで、景色はちょっと変わるんだ！" },
  { character: "KYOYA", text: "今日の積み重ねが、確かな未来をつくります。" },
  { character: "KYOYA", text: "焦らず一つずつ。続けることが力になります。" },
  { character: "KYOYA", text: "迷いがあるのは、真剣に考えている証拠です。" },
  { character: "KYOYA", text: "休むことも、前へ進むための大切な選択です。" },
  { character: "KYOYA", text: "あなたの努力は、見えないところでも実を結んでいます。" },
  { character: "KYOYA", text: "新しい一日には、新しい可能性が待っています。" },
];

const members = [
  {
    name: "KYOYA",
    role: "EMOTiON MEMBER",
    description: "真面目・堅実・誠実をモットーとする人物。冷静な視点と探究心を持ち、EMOTiONの世界を支える。",
    image: kyoyaImage,
    imageAlt: "KYOYA",
    href: "/vue.html?page=members",
    theme: "kyoya",
  },
  {
    name: "CoCo",
    role: "EMOTiON MEMBER",
    description: "明るく自由奔放な盛り上げ担当。人を楽しませることが大好き。音楽や企画を通して、みんなに笑顔を届ける。",
    image: cocoImage,
    imageAlt: "CoCo",
    href: "/vue.html?page=members",
    theme: "coco",
  },
];

const products = [
  {
    title: "EMOTiON オリジナルパーカー",
    image: hoodieImage,
    imageAlt: "白いEMOTiONロゴが胸元に入った黒いオリジナルパーカー",
    href: "https://suzuri.jp/mafuyu91228496/21907196/hoodie/s/black",
    collection: "EMOTiON ORIGINALS",
    category: "APPAREL",
    specification: "プルオーバーパーカー / BLACK",
    description: "胸元にEMOTiONのロゴをプリントした、ブラックのプルオーバーパーカー。",
    productNumber: 5,
  },
  {
    title: "EMOTiON オリジナルTシャツ",
    image: tshirtImage,
    imageAlt: "フロントにEMOTiONロゴをあしらったブラックTシャツ",
    href: "https://suzuri.jp/mafuyu91228496/21907196/t-shirt/s/black",
    collection: "EMOTiON ORIGINALS",
    category: "APPAREL",
    specification: "Tシャツ / BLACK",
    description: "胸元にEMOTiONのロゴをプリントした、ブラックのTシャツ。",
    productNumber: 6,
  },
];

const openingSteps = [
  { text: "INITIALIZING SYSTEM...", progress: 25 },
  { text: "LOADING EMOTION DATA...", progress: 50 },
  { text: "CONNECTING TO NETWORK...", progress: 75 },
  { text: "ACCESS GRANTED", progress: 100 },
];
const timers = [];
let glowElement;
let glowFrame = 0;
let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;
let musicRequest;

async function loadSongs() {
  musicRequest?.abort();
  const controller = new AbortController();
  musicRequest = controller;
  musicLoading.value = true;
  musicError.value = "";

  try {
    const response = await fetch("/api/music", { signal: controller.signal });
    if (!response.ok) throw new Error(`Music API returned ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload)) throw new Error("Music API returned an invalid response");
    songs.value = payload;
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("楽曲データをD1から読み込めませんでした", error);
    musicError.value = "楽曲データを読み込めませんでした。時間をおいて再度お試しください。";
    songs.value = [];
  } finally {
    if (!controller.signal.aborted) musicLoading.value = false;
  }
}

function showRandomQuote() {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * quoteMessages.length);
  } while (nextIndex === quoteIndex.value);
  quoteIndex.value = nextIndex;
  quote.value = quoteMessages[nextIndex];
}

function finishWelcomeAnimation(event) {
  if (event.target !== event.currentTarget || event.animationName !== "digitalShutdown") return;
  welcomeHidden.value = true;
}

function enterWorld() {
  if (entering.value) return;
  entering.value = true;
  window.scrollTo({ top: 0, behavior: "auto" });
  welcomeShuttingDown.value = true;
  // Keep the overlay dismissible when reduced-motion settings disable CSS animations.
  timers.push(window.setTimeout(() => {
    welcomeHidden.value = true;
  }, 900));
}

function onMouseMove(event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
  glowElement?.classList.add("active");
}

function onMouseLeave() {
  glowElement?.classList.remove("active");
}

function animateGlow() {
  glowX += (mouseX - glowX) * 0.12;
  glowY += (mouseY - glowY) * 0.12;
  if (glowElement) {
    glowElement.style.left = `${glowX}px`;
    glowElement.style.top = `${glowY}px`;
  }
  glowFrame = window.requestAnimationFrame(animateGlow);
}

onMounted(() => {
  openingSteps.forEach((step, index) => {
    timers.push(window.setTimeout(() => {
      openingStatus.value = step.text;
      openingProgress.value = step.progress;
    }, index * 700));
  });
  timers.push(window.setTimeout(() => {
    openingMessage.value = "WELCOME TO EMOTiON";
    openingFinale.value = true;
  }, 2800));
  timers.push(window.setTimeout(() => {
    openingHidden.value = true;
  }, 3900));
  timers.push(window.setTimeout(() => {
    openingVisible.value = false;
  }, 4900));

  showRandomQuote();
  loadSongs();

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    glowElement = document.createElement("div");
    glowElement.id = "cursor-glow";
    document.body.append(glowElement);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    glowFrame = window.requestAnimationFrame(animateGlow);
  }
});

onBeforeUnmount(() => {
  musicRequest?.abort();
  timers.forEach(window.clearTimeout);
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseleave", onMouseLeave);
  if (glowFrame) window.cancelAnimationFrame(glowFrame);
  glowElement?.remove();
});
</script>

<template>
  <div class="home-page">
    <div v-if="openingVisible" id="opening" :class="{ hide: openingHidden }">
      <div class="scanlines"></div>
      <div class="noise"></div>
      <div class="opening-content">
        <p id="openingStatus">{{ openingStatus }}</p>
        <h1 id="openingLogo" data-text="EMOTiON" :style="{ animation: openingFinale ? 'glitch 0.1s infinite' : undefined }">EMOTiON</h1>
        <div class="loading-bar"><div id="loadingProgress" :style="{ width: `${openingProgress}%` }"></div></div>
        <p id="openingMessage">{{ openingMessage }}</p>
      </div>
    </div>

    <div
      v-if="!welcomeHidden"
      class="welcome-screen"
      :class="{ 'digital-shutdown': welcomeShuttingDown, hide: welcomeHidden }"
      @animationend="finishWelcomeAnimation"
    >
      <img :src="welcomeImage" alt="EMOTiON CoCo and KYOYA" class="welcome-image" />
      <div class="welcome-overlay"></div>
      <div class="welcome-content">
        <p class="welcome-label">WELCOME TO OUR WORLD</p>
        <h1 class="welcome-logo" data-text="EMOTiON">EMOTiON</h1>
        <div class="welcome-dialogue">
          <p><span>CoCo：</span>よぉ！待ってたぜ！</p>
          <p><span>KYOYA：</span>来てくれると信じてましたよ！</p>
        </div>
        <button id="enterButton" class="enter-button" type="button" :disabled="entering" @click="enterWorld">
          ENTER THE WORLD <span aria-hidden="true">→</span>
        </button>
        <p class="welcome-footer">A NEW ENTERTAINMENT EXPERIENCE</p>
      </div>
    </div>

    <main>
      <section class="hero">
        <img
          :src="homeImage"
          alt="CoCoとKYOYAが向かい合うEMOTiONのメインビジュアル"
          class="hero-image"
        />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="eyebrow">THE FUTURE OF ENTERTAINMENT</div>
          <h1>EMOT<span>i</span>ON</h1>
          <p class="tagline">AI × 人間の想い<br />人の心を、動かす。</p>
          <p class="description">AIの力を使ってでも、人の心を動かすエンタメを作る。<br />音楽と創造力で、新しい感動を生み出す。</p>
          <div class="home-hero-actions">
            <CommonButton href="#about" label="DISCOVER MORE →" appearance="hero" />
            <CommonButton href="/vue.html?page=about" label="ABOUT ↗" appearance="hero" />
            <CommonButton href="/vue.html?page=music" label="MUSIC ↗" appearance="hero" />
            <CommonButton href="/vue.html?page=contents" label="CONTENTS ↗" appearance="hero" />
            <CommonButton href="/vue.html?page=contact" label="CONTACT ↗" appearance="hero" />
          </div>
        </div>
      </section>

      <section id="about" class="section about">
        <SectionHeading label="01 / ABOUT US" title="WHAT IS EMOTiON?" />
        <p>EMOTiONは、AIと人間の想いを掛け合わせ、人の心を動かすエンターテインメントを創造する音楽グループです。音楽、映像、キャラクターを通して、新しい世界と感情を届けます。</p>
      </section>

      <section id="daily-quote" class="section daily-quote" aria-labelledby="daily-quote-title">
        <SectionHeading id="daily-quote-title" label="A MESSAGE FROM EMOTiON" title="今日のひとこと" description="CoCoとKYOYAから、今日を彩るメッセージ。" />
        <div class="daily-quote-panel" aria-live="polite" aria-atomic="true">
          <p class="daily-quote-kicker">DAILY TRANSMISSION</p>
          <p class="daily-quote-character">{{ quote.character }}</p>
          <p class="daily-quote-message">{{ quote.text }}</p>
        </div>
        <button class="daily-quote-button" type="button" @click="showRandomQuote">別の言葉を見る <span aria-hidden="true">↻</span></button>
      </section>

      <section id="members" class="section members">
        <SectionHeading label="02 / MEMBERS" title="OUR MEMBERS" description="EMOTiONを彩る2人のメンバー。それぞれの個性と魅力をご紹介します。" />
        <div class="home-member-grid">
          <CharacterCard v-for="member in members" :key="member.name" v-bind="member" />
        </div>
        <div class="members-more"><CommonButton href="/vue.html?page=members" label="VIEW ALL MEMBERS →" appearance="hero" /></div>
      </section>

      <section id="music" class="section music">
        <SectionHeading label="03 / FEATURED MUSIC" title="OUR MUSIC" description="EDMを中心に、さまざまな音楽を制作。EMOTiONが生み出すサウンドを体験してください。" />
        <div class="featured-track">
          <div class="featured-track-image"><img :src="newGenerationImage" alt="NEW GENERATION ジャケット画像" /></div>
          <div class="featured-track-info">
            <p class="featured-track-label">EMOTiON ORIGINAL TRACK</p>
            <h3>NEW GENERATION</h3>
            <p class="featured-track-description">新しい時代を切り拓く。AIと人間の想いが交差する、EMOTiONの新たな可能性を表現した一曲。</p>
            <a href="/vue.html?page=music" class="music-button">DISCOVER MUSIC →</a>
          </div>
        </div>
        <div class="discography-list home-discography-list" :aria-busy="musicLoading">
          <p v-if="musicLoading" class="music-loading" role="status">楽曲を読み込み中...</p>
          <p v-else-if="musicError" class="no-results" role="alert">{{ musicError }}</p>
          <p v-else-if="songs.length === 0" class="no-results" role="status">楽曲データはまだ登録されていません。</p>
          <MusicCard
            v-for="(song, index) in songs"
            :key="song.videoId || song.url || song.title"
            :title="song.title"
            :image="`https://img.youtube.com/vi/${encodeURIComponent(song.videoId)}/hqdefault.jpg`"
            :image-alt="`${song.title}のYouTube画像`"
            :href="song.url"
            :number="index + 1"
          />
        </div>
        <div class="music-more"><CommonButton href="/vue.html?page=music" label="VIEW ALL MUSIC →" appearance="hero" /></div>
      </section>

      <section id="shop" class="section shop-page home-shop">
        <SectionHeading
          label="05 / SHOP"
          title="TAKE EMOTiON HOME."
          description="EMOTiONのオリジナルアパレルをSUZURIで販売中です。お気に入りのアイテムを見つけてください。"
        />
        <div class="home-shop-products">
          <ProductCard v-for="product in products" :key="product.title" v-bind="product" />
        </div>
        <div class="home-shop-more">
          <CommonButton href="/vue.html?page=shop" label="VISIT THE SHOP →" appearance="hero" />
        </div>
      </section>

      <section id="contents" class="section latest-contents">
        <SectionHeading label="04 / LATEST CONTENTS" title="FOLLOW OUR WORLD" description="音楽、映像、キャラクターたちの最新情報。EMOTiONの活動を各SNSでお楽しみください。" />
        <div class="social-grid">
          <a href="/vue.html?page=contents" class="social-card youtube-card"><div class="social-icon">▶</div><h3>YouTube</h3><p class="social-category">MUSIC VIDEOS / SHORTS</p><p>オリジナル楽曲やミュージックビデオ、ショート動画を公開。</p><span>VISIT CHANNEL →</span></a>
          <a href="/vue.html?page=contents" class="social-card instagram-card"><div class="social-icon">◎</div><h3>Instagram</h3><p class="social-category">PHOTOS / REELS</p><p>キャラクターや作品、EMOTiONの日常を発信。</p><span>FOLLOW US →</span></a>
          <a href="/vue.html?page=contents" class="social-card tiktok-card"><div class="social-icon">♪</div><h3>TikTok</h3><p class="social-category">SHORT VIDEOS</p><p>音楽とキャラクターで楽しむショートコンテンツ。</p><span>FOLLOW US →</span></a>
          <a href="/vue.html?page=contents" class="social-card x-card"><div class="social-icon">𝕏</div><h3>X</h3><p class="social-category">NEWS / UPDATES</p><p>最新情報や制作活動のお知らせを発信。</p><span>FOLLOW US →</span></a>
        </div>
        <div class="contents-more"><CommonButton href="/vue.html?page=contents" label="VIEW ALL CONTENTS →" appearance="hero" /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.home-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.home-hero-actions :deep(.hero-button) {
  margin-top: 30px;
  padding: 14px 22px;
}

.home-shop-products {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  max-width: 1160px;
  margin: 32px auto 0;
}

.home-shop-more {
  margin-top: 34px;
  text-align: center;
}

@media (max-width: 700px) {
  .home-hero-actions {
    gap: 8px;
  }

  .home-hero-actions :deep(.hero-button) {
    margin-top: 24px;
    padding: 13px 16px;
    font-size: 10px;
  }

  .home-shop-products {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
