<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import CommonButton from "../components/CommonButton.vue";
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import MusicCard from "../components/MusicCard.vue";
import PageHero from "../components/PageHero.vue";
import SectionHeading from "../components/SectionHeading.vue";
import newGenerationImage from "../../images/new-generation.png";

const searchQuery = ref(new URLSearchParams(window.location.search).get("q") || "");
const songs = ref([]);
const loading = ref(true);
const errorMessage = ref("");
const lightboxSong = ref(null);
let activeRequest;

const lightboxImage = computed(() => {
  if (!lightboxSong.value) return "";
  if (lightboxSong.value.image) return lightboxSong.value.image;
  return `https://img.youtube.com/vi/${encodeURIComponent(lightboxSong.value.videoId)}/hqdefault.jpg`;
});

async function loadSongs(keyword = "") {
  activeRequest?.abort();
  const controller = new AbortController();
  activeRequest = controller;
  loading.value = true;
  errorMessage.value = "";

  try {
    const url = new URL("/api/music", window.location.origin);
    const query = keyword.trim();
    if (query) url.searchParams.set("q", query);
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Music API returned ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload)) throw new Error("Music API returned an invalid response");
    songs.value = payload;
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("楽曲データをD1から読み込めませんでした", error);
    errorMessage.value = "楽曲データを読み込めませんでした。時間をおいて再度お試しください。";
    songs.value = [];
  } finally {
    if (!controller.signal.aborted) loading.value = false;
  }
}

function submitSearch() {
  loadSongs(searchQuery.value);
}

function openLightbox(song, event) {
  if (!event.target.closest("img")) return;
  event.preventDefault();
  lightboxSong.value = song;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxSong.value = null;
  document.body.style.overflow = "";
}

function onKeydown(event) {
  if (event.key === "Escape") closeLightbox();
}

onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  loadSongs(searchQuery.value);
});

onBeforeUnmount(() => {
  activeRequest?.abort();
  document.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <div class="music-page">
    <Header current-page="music" />

    <PageHero
      label="SOUND OF EMOTiON"
      title="MUSIC"
      description="FEEL THE SOUND. MOVE YOUR EMOTION.\n音楽と創造力で、新しい感動を。"
    />

    <main>
      <section class="section music">
        <SectionHeading label="01 / FEATURED TRACK" title="FEATURED MUSIC" />
        <p>EMOTiONが生み出すオリジナルサウンド。EDMを中心に、さまざまな音楽をお届けします。</p>

        <div class="music-feature-card new-generation-card">
          <button class="music-art" type="button" aria-label="NEW GENERATIONのジャケットを拡大表示" @click="lightboxSong = { title: 'NEW GENERATION', image: newGenerationImage }; document.body.style.overflow = 'hidden'">
            <img :src="newGenerationImage" alt="NEW GENERATION ジャケット" />
          </button>
          <div class="music-info">
            <p class="section-label">EMOTiON ORIGINAL TRACK</p>
            <h3>NEW GENERATION</h3>
            <p class="track-concept">NEW ERA. NEW SOUND. NEW EMOTION.</p>
            <p>新しい時代を切り拓く。AIと人間の想いが交差する、EMOTiONの新たな可能性を表現した一曲。</p>
            <div class="track-status"><span>EMOTiON ORIGINAL MUSIC</span><span>NOW AVAILABLE</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <SectionHeading
          label="02 / MUSIC VIDEOS"
          title="MUSIC VIDEOS"
          description="EMOTiONの楽曲と映像作品をお楽しみください。ここでしか見られない映像コンテンツをお届けします。"
        />
        <div class="video-grid">
          <a class="video-card" href="https://youtu.be/NwIukADI6XM" target="_blank" rel="noopener noreferrer">
            <div class="video-placeholder"><span>▶ WATCH MUSIC VIDEO</span></div>
            <h3>NEW GENERATION</h3>
            <p>OFFICIAL MUSIC VIDEO</p>
            <span class="video-link">WATCH ON YOUTUBE ↗</span>
          </a>
          <article class="video-card">
            <div class="video-placeholder"><span>COMING SOON</span></div>
            <h3>EMOTiON VISUAL</h3>
            <p>ORIGINAL VIDEO CONTENT</p>
          </article>
        </div>
      </section>

      <section class="section music">
        <SectionHeading
          label="03 / DISCOGRAPHY"
          title="DISCOGRAPHY"
          description="EMOTiONのリリース楽曲を紹介します。"
        />
        <form class="music-search-area" role="search" @submit.prevent="submitSearch">
          <label class="visually-hidden" for="vue-music-search-input">楽曲名を検索</label>
          <input
            id="vue-music-search-input"
            v-model="searchQuery"
            type="search"
            placeholder="楽曲名を検索..."
          />
          <CommonButton type="submit" label="SEARCH" appearance="streaming" :disabled="loading" />
        </form>

        <div class="discography-list" :aria-busy="loading">
          <p v-if="loading" class="music-loading" role="status">楽曲を読み込み中...</p>
          <p v-else-if="errorMessage" class="no-results" role="alert">{{ errorMessage }}</p>
          <p v-else-if="songs.length === 0" class="no-results" role="status">該当する楽曲がありません。</p>
          <MusicCard
            v-for="(song, index) in songs"
            :key="song.videoId || song.url || song.title"
            :title="song.title"
            :image="`https://img.youtube.com/vi/${encodeURIComponent(song.videoId)}/hqdefault.jpg`"
            :image-alt="`${song.title}のYouTube画像`"
            :href="song.url"
            :number="index + 1"
            @click="openLightbox(song, $event)"
          />
        </div>
      </section>

      <section class="section">
        <SectionHeading
          label="04 / STREAMING"
          title="LISTEN TO OUR MUSIC"
          description="各音楽配信サービスでもEMOTiONの音楽をお楽しみいただけます。"
        />
        <div class="streaming-links">
          <CommonButton href="https://open.spotify.com/intl-ja/artist/5FNe5GspyewiX3O4HwrC96?si=sGa1byqiQamNmNeRsJmkWw" target="_blank" label="Spotify ↗" appearance="streaming" />
          <CommonButton href="https://music.apple.com/jp/artist/emotion/6821497282" target="_blank" label="Apple Music ↗" appearance="streaming" />
          <CommonButton href="https://www.amazon.com/music/player/artists/B0013O9DB4/emotion" target="_blank" label="Amazon Music ↗" appearance="streaming" />
        </div>
      </section>
    </main>

    <a href="works.html" class="works-floating-button"><span>▶</span> ALL WORKS</a>
    <Footer />

    <Teleport to="body">
      <div
        v-if="lightboxSong"
        class="vue-music-lightbox active"
        role="dialog"
        aria-modal="true"
        :aria-label="`${lightboxSong.title}の画像`"
        @click.self="closeLightbox"
      >
        <button class="vue-music-lightbox-close" type="button" aria-label="閉じる" @click="closeLightbox">&times;</button>
        <img :src="lightboxImage" :alt="lightboxSong.title" @click="closeLightbox" />
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.music-page .page-hero-description {
  white-space: pre-line;
}

.music-page > main > .section {
  max-width: 1200px;
  margin-inline: auto;
}

.music-art {
  display: block;
  width: 100%;
  padding: 0;
  background: #090914;
  cursor: zoom-in;
}

.music-page :deep(.discography-item img) {
  cursor: zoom-in;
}

.music-search-area {
  max-width: 620px;
  margin-top: 28px;
}

.music-search-area input {
  padding: 14px 18px;
  background: rgba(0, 229, 255, 0.05);
  border: 1px solid rgba(0, 229, 255, 0.4);
  border-radius: 6px;
  color: #fff;
  font-size: 15px;
}

.music-search-area input::placeholder {
  color: rgba(255, 255, 255, 0.45);
}

.music-search-area input:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 2px;
}

.music-search-area :deep(.streaming-button) {
  border-radius: 6px;
  font-size: 13px;
  letter-spacing: 2px;
}

.music-loading {
  padding: 32px 20px;
  color: var(--cyan);
  text-align: center;
  font-family: Orbitron, sans-serif;
  letter-spacing: 2px;
}

.video-link {
  display: inline-block;
  margin-top: 14px;
  color: var(--cyan);
  font: 10px Orbitron, sans-serif;
  letter-spacing: 1px;
}

.vue-music-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.92);
  backdrop-filter: blur(8px);
}

.vue-music-lightbox img {
  display: block;
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border: 1px solid rgba(0, 229, 255, 0.45);
  border-radius: 8px;
  box-shadow: 0 0 35px rgba(0, 229, 255, 0.2);
  cursor: zoom-out;
}

.vue-music-lightbox-close {
  position: absolute;
  top: 20px;
  right: 28px;
  border: 0;
  background: transparent;
  color: #fff;
  font-size: 42px;
  line-height: 1;
  cursor: pointer;
}

.vue-music-lightbox-close:hover {
  color: var(--cyan);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 600px) {
  .music-search-area {
    flex-direction: column;
    align-items: stretch;
  }

  .music-search-area :deep(.streaming-button) {
    align-self: flex-start;
  }

  .vue-music-lightbox {
    padding: 12px;
  }

  .vue-music-lightbox img {
    max-width: 96vw;
    max-height: 80vh;
  }

  .vue-music-lightbox-close {
    top: 12px;
    right: 16px;
    font-size: 36px;
  }
}
</style>
