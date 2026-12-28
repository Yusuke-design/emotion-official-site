<script setup>
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import CommonButton from "../components/CommonButton.vue";
import SectionHeading from "../components/SectionHeading.vue";

const activities = [
  {
    number: "01",
    title: "MUSIC",
    description: "EDMを中心としたオリジナル楽曲の制作。音楽で新しい感情を届けます。",
    action: "EXPLORE MUSIC →",
    href: "/vue.html?page=music",
  },
  {
    number: "02",
    title: "MOVIE",
    description: "ミュージックビデオやショート動画など、映像による表現に挑戦します。",
    action: "EXPLORE MOVIES →",
    href: "/vue.html?page=contents",
  },
  {
    number: "03",
    title: "CHARACTER",
    description: "CoCo・KYOYAを中心に、個性豊かなキャラクターの世界を展開します。",
    action: "MEET MEMBERS →",
    href: "/vue.html?page=members",
  },
  {
    number: "04",
    title: "CREATIVE",
    description: "漫画、グッズ、デジタルコンテンツなど、さまざまな作品を制作します。",
    action: "EXPLORE CREATIVE →",
    href: "/vue.html?page=shop",
  },
];
</script>

<template>
  <div class="about-page">
    <Header current-page="about" />

    <main>
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow">WHO WE ARE</div>
          <h1>ABOUT</h1>
          <p class="tagline">AI × 人間の想い<br />人の心を、動かす。</p>
          <p class="description">私たちEMOTiONについて。</p>
        </div>
      </section>

      <section class="section about">
        <SectionHeading label="01 / ABOUT EMOTiON" title="WHAT IS EMOTiON?" />
        <p>
          EMOTiONは「AIの力を使ってでも、人の心を動かすエンタメを作る」
          をテーマに活動する音楽・エンターテインメントグループです。
        </p>
        <p>
          AIを単なる制作ツールとしてではなく、人間の想像力と組み合わせることで、
          これまでにない表現や感動を生み出すことを目指しています。
        </p>
      </section>

      <section class="section">
        <SectionHeading label="02 / OUR VISION" title="OUR VISION" />
        <p class="tagline">TECHNOLOGY MEETS EMOTION.</p>
        <p>
          テクノロジーが進化しても、人の心を動かすのは創造する想い。
          私たちは新しい技術と自由な発想を掛け合わせ、
          人々の記憶に残るエンターテインメントを創造します。
        </p>
      </section>

      <section class="section music">
        <SectionHeading label="03 / OUR ACTIVITIES" title="OUR ACTIVITIES" />
        <p class="activities-intro">
          音楽、映像、キャラクター、クリエイティブ。<br />
          さまざまな表現を通して、新しいエンターテインメントを創造します。
        </p>
        <div class="activity-grid">
          <a v-for="activity in activities" :key="activity.number" :href="activity.href" class="activity-card">
            <div class="activity-number">{{ activity.number }}</div>
            <h3>{{ activity.title }}</h3>
            <p>{{ activity.description }}</p>
            <span>{{ activity.action }}</span>
          </a>
        </div>
      </section>

      <section class="section about-message">
        <SectionHeading label="04 / MESSAGE" title="WELCOME TO OUR WORLD" />
        <p>
          EMOTiONが生み出す音楽や映像、キャラクターを通して、
          あなたの日常に少しでも新しい感情や刺激を届けられたら嬉しいです。
        </p>
        <p>ぜひ、私たちの世界を楽しんでください。</p>
        <CommonButton href="/vue.html" label="BACK TO HOME →" appearance="hero" />
      </section>
    </main>

    <Footer copyright="© 2026 EMOTiON OFFICIAL" />
  </div>
</template>

<style scoped>
.about-message :deep(.hero-button) {
  margin-top: 24px;
}

@media (max-width: 700px) {
  .about-page .activity-grid {
    grid-template-columns: 1fr;
  }

  .about-page .activity-card {
    padding: 26px 22px;
  }
}
</style>
