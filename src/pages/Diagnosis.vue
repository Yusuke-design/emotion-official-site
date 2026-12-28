<script setup>
import { computed, nextTick, ref } from "vue";
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import cocoImage from "../../images/coco.png";
import kyoyaImage from "../../images/kyoya.png";
import takeItEasyImage from "../../images/take-it-easy.png";
import dreamCityTokyoImage from "../../images/dream-city-tokyo.png";
import newGenerationImage from "../../images/new-generation.png";
import welcomeImage from "../../images/welcome.png";

const questions = [
  { text: "予定のない休日、まず何をする？", choices: ["気になる場所へ飛び出す", "一日の計画を立てる", "好きな音楽に浸る", "友だちに連絡してみる"] },
  { text: "チームで新しい企画を始めるなら？", choices: ["面白そう！まずやってみよう", "目的と段取りを整理する", "世界観や表現を考え込む", "みんなの意見を聞いてつなぐ"] },
  { text: "落ち込んだ友だちに、あなたは？", choices: ["外へ連れ出して気分転換", "何があったか聞いて一緒に考える", "そっと好きな曲を送る", "そばにいて話を聞く"] },
  { text: "心が動く瞬間に近いのは？", choices: ["予想外の冒険に出会ったとき", "努力が結果につながったとき", "音や景色に包まれたとき", "誰かと気持ちが通じたとき"] },
  { text: "大事な決断をするときの軸は？", choices: ["ワクワクするかどうか", "納得できる根拠があるか", "自分の美意識に合うか", "周りの人も笑顔になれるか"] },
  { text: "あなたが褒められて嬉しいのは？", choices: ["一緒にいると楽しい！", "頼りになるね", "センスがいいね", "話すと安心する"] },
  { text: "未来の自分にひとこと伝えるなら？", choices: ["もっと自由に楽しんで！", "一歩ずつ進めば大丈夫", "心の声を忘れないで", "大切な人と笑っていてね"] },
];

const types = [
  {
    id: "coco",
    name: "ひらめきアドベンチャー",
    subtitle: "FEARLESS SPARK",
    image: cocoImage,
    imageAlt: "ひらめきアドベンチャータイプのキャラクター",
    description: "好奇心と行動力で、毎日に新しい風を吹き込むあなた。周りまで明るくするムードメーカーです。",
    coco: "そのひらめき、最高じゃん！一緒に面白いこと始めようぜ！",
    kyoya: "あなたの行動力は、周囲の可能性まで広げてくれます。",
  },
  {
    id: "kyoya",
    name: "誠実なストラテジスト",
    subtitle: "STEADY SIGNAL",
    image: kyoyaImage,
    imageAlt: "誠実なストラテジストタイプのキャラクター",
    description: "落ち着いて物事を見つめ、着実に答えへ進むあなた。信頼を積み上げるチームの要です。",
    coco: "困ったときに頼れるって、ほんと心強いよな！",
    kyoya: "丁寧に進むあなたらしさを、これからも大切にしてください。",
  },
  {
    id: "dreamer",
    name: "感性のドリームメイカー",
    subtitle: "CREATIVE WAVE",
    image: cocoImage,
    imageAlt: "感性のドリームメイカータイプのキャラクター",
    description: "豊かな感性で、何気ない日常から物語を見つけるあなた。独自の視点で世界に彩りを添えます。",
    coco: "そのアイデア、聞かせて！きっと世界が広がるね！",
    kyoya: "あなたの感性は、まだない景色を描く力になります。",
  },
  {
    id: "heart",
    name: "共感のハートコネクター",
    subtitle: "EMPATHY LINK",
    image: kyoyaImage,
    imageAlt: "共感のハートコネクタータイプのキャラクター",
    description: "人の気持ちに自然と寄り添えるあなた。あたたかなつながりを育てる、かけがえのない存在です。",
    coco: "あなたがいると、みんな自然と笑顔になれるんだ！",
    kyoya: "人の声に耳を傾ける優しさは、確かな強さです。",
  },
];

const recommendations = {
  coco: [
    { title: "TAKE IT EASY!", category: "UPTEMPO TRACK", image: takeItEasyImage, href: "https://youtu.be/cZLpq8C_p0k", reason: "軽やかなビートに乗って、あなたの行動力をさらに加速。" },
    { title: "EMOTiON SHORTS", category: "SHORT VIDEOS", image: cocoImage, href: "https://www.youtube.com/@EMOTiON-l2i-q7l/shorts", reason: "CoCoたちのショート動画で、次のひらめきを見つけよう。" },
    { title: "CoCo PROFILE", category: "CHARACTER", image: cocoImage, href: "/vue.html?page=members", reason: "自由で明るいCoCoのプロフィールをチェック。" },
  ],
  kyoya: [
    { title: "DreamCityTokyo", category: "EMOTiON MUSIC", image: dreamCityTokyoImage, href: "https://youtu.be/eaqEDLteQhg", reason: "都会の景色を描く楽曲を、落ち着いて味わってみて。" },
    { title: "EMOTiON NOTE", category: "COLUMN", image: kyoyaImage, href: "https://note.com/ready_phlox6732", reason: "制作の考えや背景に触れて、好奇心を深められます。" },
    { title: "KYOYA PROFILE", category: "CHARACTER", image: kyoyaImage, href: "/vue.html?page=members", reason: "誠実で探究心のあるKYOYAの魅力をチェック。" },
  ],
  dreamer: [
    { title: "NEW GENERATION", category: "MUSIC VIDEO", image: newGenerationImage, href: "https://youtu.be/NwIukADI6XM", reason: "音と映像が描くEMOTiONの世界に浸ってみて。" },
    { title: "VISUAL GALLERY", category: "ARTWORKS", image: dreamCityTokyoImage, href: "/vue.html?page=contents", reason: "楽曲アートやキャラクターのビジュアルを楽しめます。" },
    { title: "ORIGINAL WALLPAPER", category: "DIGITAL ITEM", image: welcomeImage, href: "https://suzuri.jp/mafuyu91228496/digital_products/168397", reason: "お気に入りのビジュアルを、日常の画面にも。" },
  ],
  heart: [
    { title: "EMOTiON SHORTS", category: "SHORT VIDEOS", image: kyoyaImage, href: "https://www.youtube.com/@EMOTiON-l2i-q7l/shorts", reason: "短い動画から、心に残るひとことや表情を見つけよう。" },
    { title: "EMOTiON NOTE", category: "COLUMN", image: cocoImage, href: "https://note.com/ready_phlox6732", reason: "作り手の想いや言葉に触れたいあなたにおすすめ。" },
    { title: "TAKE IT EASY!", category: "EMOTiON MUSIC", image: takeItEasyImage, href: "https://youtu.be/cZLpq8C_p0k", reason: "肩の力を抜いて、音楽と一緒にひと休み。" },
  ],
};

const current = ref(0);
const scores = ref([0, 0, 0, 0]);
const finished = ref(false);
const shareStatus = ref("");
const currentQuestion = computed(() => questions[current.value]);
const percent = computed(() => Math.round(current.value / questions.length * 100));
const stepLabel = computed(() => `QUESTION ${String(Math.min(current.value + 1, questions.length)).padStart(2, "0")} / 07`);
const resultType = computed(() => {
  if (!finished.value) return null;
  const maxScore = Math.max(...scores.value);
  // Keep the legacy tie rule: indexOf chooses the first (lowest numbered) type.
  return types[scores.value.indexOf(maxScore)];
});
const recommendedItems = computed(() => resultType.value ? recommendations[resultType.value.id] : []);

function answer(choiceIndex) {
  if (finished.value || !Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex > 3) return;
  scores.value[choiceIndex] += 1;
  current.value += 1;
  if (current.value >= questions.length) finished.value = true;
}

async function retry() {
  current.value = 0;
  scores.value = [0, 0, 0, 0];
  finished.value = false;
  shareStatus.value = "";
  await nextTick();
  document.getElementById("diagnosis-app")?.scrollIntoView({ behavior: "smooth" });
}

async function shareResult() {
  if (!resultType.value) return;
  const shareData = {
    title: "EMOTiON性格診断",
    text: `私の診断結果は「${resultType.value.name}」でした！あなたも診断してみてね。`,
    url: window.location.href,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
      window.open(shareUrl, "_blank", "noopener,noreferrer");
      shareStatus.value = "Xのシェア画面を開きました。";
    }
  } catch (error) {
    if (error.name !== "AbortError") shareStatus.value = "シェアを開けませんでした。もう一度お試しください。";
  }
}
</script>

<template>
  <div class="diagnosis-vue-page">
    <Header current-page="diagnosis" />
    <main class="diagnosis-page">
      <section class="diagnosis-hero">
        <p class="diagnosis-eyebrow">EMOTiON CHARACTER ANALYSIS / 01</p>
        <h1 data-text="PERSONALITY">PERSONALITY<br /><span>DIAGNOSIS</span></h1>
        <p>7つの質問から、あなたの中にいるEMOTiONキャラクターを解析。</p>
        <a href="#diagnosis-app" class="diagnosis-start-link">診断をスタート <span aria-hidden="true">↓</span></a>
      </section>

      <section class="diagnosis-shell" id="diagnosis-app" aria-labelledby="diagnosis-title">
        <div class="diagnosis-heading">
          <p class="section-label">PERSONALITY SCAN / 7 QUESTIONS</p>
          <h2 id="diagnosis-title">あなたの感情回路をチェック</h2>
        </div>
        <div class="diagnosis-progress" aria-label="診断の進捗">
          <div class="diagnosis-progress-meta"><span>{{ stepLabel }}</span><span>{{ percent }}%</span></div>
          <div class="diagnosis-progress-track"><span :style="{ width: `${percent}%` }"></span></div>
        </div>

        <div v-if="!finished" :key="current" class="diagnosis-card is-entering" aria-live="polite">
          <p class="diagnosis-question-index">SIGNAL {{ String(current + 1).padStart(2, "0") }}</p>
          <h3>{{ currentQuestion.text }}</h3>
          <div class="diagnosis-choices">
            <button
              v-for="(choice, index) in currentQuestion.choices"
              :key="choice"
              class="diagnosis-choice"
              type="button"
              @click="answer(index)"
            >
              <span class="choice-index">0{{ index + 1 }}</span>
              <span>{{ choice }}</span>
              <span class="choice-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div v-else class="diagnosis-result" aria-live="polite">
          <p class="diagnosis-result-kicker">SCAN COMPLETE / {{ resultType.subtitle }}</p>
          <div class="diagnosis-result-main">
            <div class="diagnosis-result-portrait" :class="resultType.id"><img :src="resultType.image" :alt="resultType.imageAlt" /></div>
            <div>
              <p class="diagnosis-result-label">あなたの診断結果</p>
              <h3>{{ resultType.name }}</h3>
              <p class="diagnosis-result-description">{{ resultType.description }}</p>
            </div>
          </div>
          <div class="diagnosis-comments">
            <article><p>CoCo <span>MESSAGE</span></p><blockquote>{{ resultType.coco }}</blockquote></article>
            <article><p>KYOYA <span>MESSAGE</span></p><blockquote>{{ resultType.kyoya }}</blockquote></article>
          </div>
          <section class="diagnosis-recommendations" aria-labelledby="diagnosis-recommendations-title">
            <p class="diagnosis-recommendations-kicker">CONTENT PICKUP / {{ resultType.subtitle }}</p>
            <h3 id="diagnosis-recommendations-title">あなたへのおすすめ</h3>
            <p class="diagnosis-recommendations-intro">{{ resultType.name }}タイプのあなたにおすすめしたい、EMOTiONのコンテンツ。</p>
            <div class="diagnosis-recommendation-grid">
              <a
                v-for="item in recommendedItems"
                :key="item.title"
                class="diagnosis-recommendation-card"
                :href="item.href"
                :target="item.href.startsWith('http') ? '_blank' : undefined"
                :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              >
                <div class="diagnosis-recommendation-image"><img :src="item.image" alt="" loading="lazy" /><span>{{ item.category }}</span></div>
                <div class="diagnosis-recommendation-copy"><h4>{{ item.title }}<span aria-hidden="true">↗</span></h4><p>{{ item.reason }}</p></div>
              </a>
            </div>
          </section>
          <div class="diagnosis-actions">
            <button class="diagnosis-action primary" type="button" @click="retry">もう一度診断する <span aria-hidden="true">↻</span></button>
            <button class="diagnosis-action" type="button" @click="shareResult">結果をシェア <span aria-hidden="true">↗</span></button>
          </div>
          <p class="diagnosis-share-status" aria-live="polite">{{ shareStatus }}</p>
        </div>

        <p class="diagnosis-note">回答内容は保存されません。直感で選んでみてください。</p>
      </section>
    </main>
    <Footer copyright="© 2026 EMOTiON. ALL RIGHTS RESERVED." />
  </div>
</template>
