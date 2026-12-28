<script setup>
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import ProductCard from "../components/ProductCard.vue";
import kyoyaImage from "../../images/kyoya.png";
import cocoImage from "../../images/coco.png";
import bookcoverCanvasImage from "../../assets/shop/bookcover_canvas.png";
import bookcoverLeatherImage from "../../assets/shop/bookcover_leather.png";
import tumblerImage from "../../assets/shop/tumbler.png";
import glassImage from "../../assets/shop/glass.png";
import hoodieImage from "../../assets/shop/emotion-hoodie.png";
import tshirtImage from "../../assets/shop/emotion-tshirt.png";
import deskCalendarImage from "../../assets/shop/desk_calendar.png";
import wallpaperImage from "../../assets/shop/wallpaper_free.png";
import calendarImage from "../../assets/shop/calendar.png";

const kyoyaProducts = [
  {
    number: "01",
    productNumber: "01",
    title: "KYOYAの「超集中」ブックカバー",
    image: bookcoverCanvasImage,
    imageAlt: "ミッドナイトブルーのキャンバスブックカバー。黒い面にKYOYAの超集中デザイン",
    href: "https://suzuri.jp/mafuyu91228496/21858205/tradeworks-canvas-book-cover-for-shop/free/midnightblue",
    description: "読書に集中したいひとときに。KYOYAのこだわりをキャンバスに。",
    collection: "KYOYA COLLECTION",
    category: "READING",
    specification: "キャンバスブックカバー / MIDNIGHT BLUE",
    visualMark: "KYOYA / READING",
  },
  {
    number: "02",
    productNumber: "02",
    title: "KYOYAの「超集中」ブックカバー",
    image: bookcoverLeatherImage,
    imageAlt: "ブラウンのレザーブックカバー。黒い面にKYOYAの超集中デザイン",
    href: "https://suzuri.jp/mafuyu91228496/21858205/tradeworks-leather-book-cover-for-shop/free/brown",
    description: "本を開くたびに手になじむ、ブラウンのレザーブックカバー。",
    collection: "KYOYA COLLECTION",
    category: "READING",
    specification: "レザーブックカバー / BROWN",
    visualMark: "KYOYA / READING",
  },
];

const cocoProducts = [
  {
    number: "03",
    productNumber: "03",
    title: "CoCoの飲んべぇグラス・タンブラー",
    image: tumblerImage,
    imageAlt: "CoCoのイラストを印刷したサーモタンブラー",
    href: "https://suzuri.jp/mafuyu91228496/21857941/thermo-tumbler/360ml/white",
    description: "CoCoの遊び心を、冷たいドリンクにも温かい飲み物にも。",
    collection: "COCO COLLECTION",
    category: "DRINKWARE",
    specification: "サーモタンブラー 360ml / WHITE",
    imageClass: "shop-photo-crop--drinkware",
    visualMark: "COCO / DRINKWARE",
  },
  {
    number: "04",
    productNumber: "04",
    title: "CoCoの飲んべぇグラス",
    image: glassImage,
    imageAlt: "CoCoのイラストを印刷した透明なロングサイズウォーターグラス",
    href: "https://suzuri.jp/mafuyu91228496/21857941/long-sized-water-glass/l/clear",
    description: "CoCoと過ごす、いつもの一杯。テーブルに置いておきたいロンググラス。",
    collection: "COCO COLLECTION",
    category: "DRINKWARE",
    specification: "ロングサイズウォーターグラス / CLEAR",
    imageClass: "shop-photo-crop--drinkware",
    visualMark: "COCO / DRINKWARE",
  },
];

const apparelProducts = [
  {
    number: "05",
    productNumber: "05",
    title: "EMOTiON オリジナルパーカー",
    image: hoodieImage,
    imageAlt: "フロントにEMOTiONロゴをあしらったブラックパーカー",
    href: "https://suzuri.jp/mafuyu91228496/21907196/hoodie/s/black",
    description: "胸元にEMOTiONのロゴをプリントした、ブラックのプルオーバーパーカー。",
    collection: "EMOTiON ORIGINALS",
    category: "APPAREL",
    specification: "プルオーバーパーカー / BLACK",
    imageClass: "shop-photo-crop--hoodie",
  },
  {
    number: "06",
    productNumber: "06",
    title: "EMOTiON オリジナルTシャツ",
    image: tshirtImage,
    imageAlt: "フロントにEMOTiONロゴをあしらったブラックTシャツ",
    href: "https://suzuri.jp/mafuyu91228496/21907196/t-shirt/s/black",
    description: "胸元にEMOTiONのロゴをプリントした、ブラックのTシャツ。",
    collection: "EMOTiON ORIGINALS",
    category: "APPAREL",
    specification: "Tシャツ / BLACK",
    imageClass: "shop-photo-crop--apparel",
  },
];

const availableItems = [
  {
    type: "2027 / DESK CALENDAR",
    image: deskCalendarImage,
    imageAlt: "EMOTiONのキャラクターが表紙の2027年卓上カレンダー",
    title: "EMOTiON 2027 DESK CALENDAR",
    description: "2027年版の卓上カレンダー。毎日のデスクにEMOTiONを。",
    specification: "卓上カレンダー / WHITE",
    href: "https://suzuri.jp/mafuyu91228496/21468867/desk-calendar/2027/white",
    photoClass: "",
    linkLabel: "SUZURIで購入する",
  },
  {
    type: "DIGITAL / FREE WALLPAPER",
    image: wallpaperImage,
    imageAlt: "ネオンの街を背景にしたCoCoとKYOYAのスマートフォン用壁紙",
    title: "FREE ORIGINAL WALLPAPER",
    description: "CoCoとKYOYAのスマートフォン用オリジナル壁紙。無料でダウンロードできます。",
    specification: "DIGITAL DOWNLOAD / FREE",
    href: "https://suzuri.jp/mafuyu91228496/digital_products/168397",
    photoClass: "shop-available-photo-wallpaper",
    linkLabel: "SUZURIで見る",
  },
  {
    type: "2027 / DIGITAL WALLPAPER CALENDAR",
    image: calendarImage,
    imageAlt: "EMOTiONのキャラクターがデザインされた2027年1月のスマートフォン用壁紙カレンダー",
    title: "2027 EMOTiON SMARTPHONE CALENDAR",
    description: "EMOTiONのキャラクターと過ごす、2027年のスマートフォン用壁紙カレンダー。",
    specification: "",
    href: "https://suzuri.jp/mafuyu91228496/digital_products/168487",
    photoClass: "shop-available-photo-digital",
    linkLabel: "SUZURIで見る",
  },
];
</script>

<template>
  <div class="shop-page">
    <Header current-page="shop" />

    <main>
      <section class="shop-hero" aria-labelledby="shop-title">
        <div class="shop-hero-copy">
          <p class="section-label">06 / OFFICIAL STORE</p>
          <h1 id="shop-title">TAKE EMOTiON<br /><span>HOME.</span></h1>
          <p class="shop-hero-lead">EMOTiONの世界を、あなたの日常に。</p>
          <p class="shop-hero-description">CoCoとKYOYAの個性が詰まったオリジナルグッズ。<br />お気に入りのキャラクターと、いつもの日常を。</p>
          <a class="shop-hero-link" href="#collections">COLLECTIONS <span aria-hidden="true">↓</span></a>
        </div>
        <div class="shop-hero-art" aria-label="EMOTiONのキャラクター CoCo と KYOYA">
          <div class="shop-hero-orbit" aria-hidden="true"></div>
          <img class="shop-hero-character shop-hero-kyoya" :src="kyoyaImage" alt="KYOYA" />
          <img class="shop-hero-character shop-hero-coco" :src="cocoImage" alt="CoCo" />
          <span class="shop-hero-caption" aria-hidden="true">EMOTiON / EVERYDAY OBJECTS</span>
        </div>
        <span class="shop-hero-index" aria-hidden="true">E / 07</span>
      </section>

      <section class="shop-intro" id="collections" aria-labelledby="collections-title">
        <div><p class="section-label">01 / CHARACTER COLLECTIONS</p><h2 id="collections-title">FIND YOUR<br /><span>FAVORITE.</span></h2></div>
        <p>キャラクターの個性を、暮らしの中に。<br />気になるアイテムから、SUZURIの商品ページをご覧ください。</p>
      </section>

      <section class="shop-feature shop-feature-kyoya" aria-labelledby="kyoya-collection">
        <div class="shop-feature-copy">
          <p class="section-label">02 / KYOYA COLLECTION</p>
          <h2 id="kyoya-collection">FOCUS ON<br /><span>YOURSELF.</span></h2>
          <p class="shop-feature-jp">読書の時間にも、<br />自分らしいこだわりを。</p>
          <p class="shop-feature-description">KYOYAの「超集中」ブックカバー。お気に入りの本と過ごす時間に、静かな個性を添えます。</p>
          <a class="shop-text-link" href="#kyoya-products">KYOYA ITEMS <span aria-hidden="true">↘</span></a>
        </div>
        <div class="shop-feature-visual">
          <img :src="kyoyaImage" alt="オリジナルキャラクター KYOYA" loading="lazy" />
          <span class="shop-feature-stamp" aria-hidden="true">KYOYA<br />COLLECTION</span>
        </div>
      </section>
      <section class="shop-products" id="kyoya-products" aria-label="KYOYA コレクションの商品">
        <ProductCard v-for="product in kyoyaProducts" :key="product.number" v-bind="product" />
      </section>

      <section class="shop-feature shop-feature-coco" aria-labelledby="coco-collection">
        <div class="shop-feature-visual">
          <img :src="cocoImage" alt="オリジナルキャラクター CoCo" loading="lazy" />
          <span class="shop-feature-stamp" aria-hidden="true">COCO<br />COLLECTION</span>
        </div>
        <div class="shop-feature-copy">
          <p class="section-label">03 / COCO COLLECTION</p>
          <h2 id="coco-collection">A LITTLE<br /><span>PLAYFUL.</span></h2>
          <p class="shop-feature-jp">毎日の一杯に、<br />ちょっとした遊び心を。</p>
          <p class="shop-feature-description">CoCoの飲んべぇデザインをあしらったグラスとタンブラー。いつもの一杯を、少し楽しい時間に。</p>
          <a class="shop-text-link" href="#coco-products">COCO ITEMS <span aria-hidden="true">↘</span></a>
        </div>
      </section>
      <section class="shop-products" id="coco-products" aria-label="CoCo コレクションの商品">
        <ProductCard v-for="product in cocoProducts" :key="product.number" v-bind="product" />
      </section>

      <section class="shop-feature shop-feature-apparel" aria-labelledby="apparel-collection">
        <div class="shop-feature-copy">
          <p class="section-label">04 / EMOTiON APPAREL</p>
          <h2 id="apparel-collection">WEAR YOUR<br /><span>EMOTiON.</span></h2>
          <p class="shop-feature-jp">EMOTiONのロゴを、<br />いつものスタイルに。</p>
          <p class="shop-feature-description">オリジナルデザインのブラックパーカーがSUZURIで販売中です。</p>
          <a class="shop-text-link" href="#apparel-products">APPAREL ITEM <span aria-hidden="true">↘</span></a>
        </div>
        <div class="shop-feature-visual shop-feature-apparel-visual">
          <img :src="hoodieImage" alt="白いEMOTiONロゴが胸元に入った黒いオリジナルパーカー" loading="lazy" />
          <span class="shop-feature-stamp" aria-hidden="true">EMOTiON<br />APPAREL</span>
        </div>
      </section>
      <section class="shop-products" id="apparel-products" aria-label="EMOTiON オリジナルアパレル">
        <ProductCard v-for="product in apparelProducts" :key="product.number" v-bind="product" />
      </section>

      <section class="shop-more section" aria-labelledby="shop-more-title">
        <p class="section-label">05 / MORE FROM EMOTiON</p>
        <h2 id="shop-more-title">MORE FROM EMOTiON.</h2>
        <p class="shop-more-lead">販売中の商品と、これからのラインナップをご紹介します。</p>
        <div class="shop-more-group">
          <div class="shop-more-heading"><span>01</span><h3>AVAILABLE NOW</h3><p>販売中のアイテム</p></div>
          <div class="shop-more-grid">
            <article v-for="item in availableItems" :key="item.title" class="shop-more-card shop-available-card">
              <span class="shop-more-type">{{ item.type }}</span>
              <div class="shop-available-photo" :class="item.photoClass"><img :src="item.image" :alt="item.imageAlt" loading="lazy" /></div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.description }}</p>
              <p v-if="item.specification" class="shop-available-spec">{{ item.specification }}</p>
              <a :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.linkLabel }} <span aria-hidden="true">↗</span></a>
              <span class="shop-external-note">EXTERNAL STORE / SUZURI</span>
            </article>
          </div>
        </div>
        <div class="shop-more-group">
          <div class="shop-more-heading"><span>02</span><h3>DIGITAL COLLECTION</h3><p>デジタルアイテム / COMING SOON</p></div>
          <div class="shop-more-grid shop-more-grid-two"><article class="shop-more-card is-coming-soon"><span class="shop-more-type">DIGITAL / COMING SOON</span><h4>ORIGINAL MANGA</h4><p>EMOTiONの世界を描いたオリジナル漫画。</p><span class="shop-coming-label">COMING SOON</span></article></div>
        </div>
        <div class="shop-more-group">
          <div class="shop-more-heading"><span>03</span><h3>ORIGINAL GOODS</h3><p>オリジナルグッズ / COMING SOON</p></div>
          <div class="shop-more-grid shop-more-grid-two"><article class="shop-more-card is-coming-soon"><span class="shop-more-type">GOODS / COMING SOON</span><h4>CHARACTER GOODS</h4><p>CoCo・KYOYAのオリジナルグッズ。</p><span class="shop-coming-label">COMING SOON</span></article></div>
        </div>
      </section>

      <section class="shop-message" aria-label="EMOTiON公式ストア">
        <p class="section-label">05 / OUR CONCEPT</p>
        <h2>TAKE EMOTiON HOME.</h2>
        <p>作品を楽しむだけでなく、日常の中でもEMOTiONを感じてもらえるように。</p>
      </section>
    </main>

    <Footer copyright="© 2026 EMOTiON. ALL RIGHTS RESERVED." />
  </div>
</template>
