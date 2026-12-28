<script setup>
import { computed, ref } from "vue";
import CharacterCard from "../components/CharacterCard.vue";
import CommonButton from "../components/CommonButton.vue";
import Footer from "../components/Footer.vue";
import Header from "../components/Header.vue";
import SectionHeading from "../components/SectionHeading.vue";
import cocoImage from "../../images/coco.png";
import kyoyaImage from "../../images/kyoya.png";

const memberData = {
  kyoya: {
    key: "kyoya",
    name: "KYOYA",
    image: kyoyaImage,
    role: "正統派担当",
    description: "Kから始まる有名私立大学の文系学部出身。真面目・堅実・誠実をモットーとする人物。冷静な視点と探究心を持ち、EMOTiONの世界を支える。",
    personality: "真面目・堅実・誠実",
    hobby: "筋トレ・読書",
    age: "22歳",
    stats: { str: 100, int: 88, cre: 68, spd: 57, men: 86, cha: 74 },
  },
  coco: {
    key: "coco",
    name: "CoCo",
    image: cocoImage,
    role: "盛り上げ担当",
    description: "元は池袋や歌舞伎町でメンコンやっていた。明るく自由奔放な盛り上げ担当。人を楽しませることが大好き。音楽や企画を通して、みんなに笑顔を届ける。",
    personality: "明るい・自由奔放",
    hobby: "ゲーム・コスプレ・酒",
    age: "22歳",
    stats: { str: 63, int: 23, cre: 92, spd: 84, men: 75, cha: 96 },
  },
};

const memberList = [memberData.kyoya, memberData.coco];
const activeKey = ref("kyoya");
const activeMember = computed(() => memberData[activeKey.value]);
const statDefinitions = [
  { key: "str", name: "STR", label: "筋力" },
  { key: "int", name: "INT", label: "知力" },
  { key: "cre", name: "CRE", label: "創造性" },
  { key: "spd", name: "SPD", label: "素早さ" },
  { key: "men", name: "MEN", label: "精神力" },
  { key: "cha", name: "CHA", label: "魅力" },
];

const conversations = [
  [
    { speaker: "CoCo", text: "ねえキョウヤ！今日も頑張っていこうよ！" },
    { speaker: "KYOYA", text: "その前に、今日の目標を決めよう。" },
    { speaker: "CoCo", text: "えー！とりま、楽しむことが一番でしょ！" },
    { speaker: "KYOYA", text: "楽しむためにも、計画は大切だと思うけどね。" },
    { speaker: "CoCo", text: "もう！キョウヤは真面目すぎるんだよ！" },
  ],
  [
    { speaker: "KYOYA", text: "CoCo、昨日お願いした資料は完成した？" },
    { speaker: "CoCo", text: "もちろん！……たぶん！" },
    { speaker: "KYOYA", text: "たぶん、というのが少し気になるんだけど。" },
    { speaker: "CoCo", text: "細かいことは気にしない！気楽に行こうよ！" },
    { speaker: "KYOYA", text: "少しは慎重に考えてほしいな……。" },
  ],
  [
    { speaker: "CoCo", text: "キョウヤって、どうしてそんなに筋トレするの？" },
    { speaker: "KYOYA", text: "毎日の積み重ねが、自分を成長させるからだよ。" },
    { speaker: "CoCo", text: "なるほど！じゃあ俺も今日から頑張る！" },
    { speaker: "KYOYA", text: "珍しいね。何を始めるつもり？" },
    { speaker: "CoCo", text: "毎日の酒の量を減らすこと！" },
    { speaker: "KYOYA", text: "酒は減らすより飲まないほうが健康にいいと思うけどね…" },
  ],
];

const currentConversation = ref([]);
const conversationIndex = ref(0);
const conversationStatus = ref("SYSTEM STANDBY...");
const speaker = ref("SYSTEM");
const line = ref("2人と会話してみましょう！");
const isTalking = ref(false);
const activeSpeaker = computed(() => isTalking.value ? speaker.value.toLowerCase() : "");

function selectMember(key) {
  if (memberData[key]) activeKey.value = key;
}

function showConversationLine() {
  const current = currentConversation.value[conversationIndex.value];
  speaker.value = current.speaker;
  line.value = current.text;
}

function beginConversation() {
  const randomIndex = Math.floor(Math.random() * conversations.length);
  currentConversation.value = conversations[randomIndex];
  conversationIndex.value = 0;
  isTalking.value = true;
  conversationStatus.value = "CONVERSATION STARTED";
  showConversationLine();
}

function nextConversation() {
  if (!isTalking.value) return;
  conversationIndex.value += 1;
  if (conversationIndex.value >= currentConversation.value.length) {
    isTalking.value = false;
    speaker.value = "SYSTEM";
    line.value = "会話は終了しました。またお話ししましょう！";
    conversationStatus.value = "CONVERSATION COMPLETED";
    return;
  }
  showConversationLine();
}
</script>

<template>
  <div class="members-page">
    <Header current-page="members" />

    <main>
      <section class="hero">
        <div class="hero-content">
          <div class="eyebrow">MEET OUR CHARACTERS</div>
          <h1>MEMBERS</h1>
          <p class="tagline">TWO CHARACTERS.<br />ONE ENTERTAINMENT.</p>
          <p class="description">EMOTiONを彩る個性豊かなメンバーを紹介します。</p>
        </div>
      </section>

      <section class="section members" aria-labelledby="members-title">
        <SectionHeading
          label="01 / EMOTiON MEMBERS"
          title="MEET THE MEMBERS"
          description="それぞれ異なる個性と魅力を持つCoCoとKYOYA。2人が織りなすEMOTiONの世界をお楽しみください。"
        />

        <div class="home-member-grid members-overview-grid">
          <CharacterCard
            v-for="member in memberList"
            :key="member.key"
            :name="member.name"
            :role="member.role"
            :description="member.description"
            :image="member.image"
            :image-alt="member.name"
            href="#member-profile"
            :theme="member.key"
            @click.prevent="selectMember(member.key)"
          />
        </div>

        <div class="member-tabs" role="group" aria-label="プロフィールを選択">
          <button
            v-for="member in memberList"
            :key="member.key"
            class="member-tab"
            :class="{ active: activeKey === member.key }"
            type="button"
            :aria-pressed="activeKey === member.key"
            @click="selectMember(member.key)"
          >
            {{ member.name }}
          </button>
        </div>

        <article id="member-profile" class="profile-panel" aria-live="polite">
          <img class="member-image" :src="activeMember.image" :alt="activeMember.name" />
          <h3>{{ activeMember.name }}</h3>
          <p>EMOTiON MEMBER</p>
          <p class="profile-text">{{ activeMember.description }}</p>
          <div class="profile-details">
            <p><span>ROLE</span> {{ activeMember.role }}</p>
            <p><span>PERSONALITY</span> {{ activeMember.personality }}</p>
            <p><span>HOBBY</span> {{ activeMember.hobby }}</p>
          </div>
        </article>

        <section class="rpg-status" aria-labelledby="status-title">
          <div class="rpg-status-heading">
            <div>
              <p class="rpg-status-kicker">CHARACTER DATABASE / 01</p>
              <h2 id="status-title">CHARACTER STATUS</h2>
            </div>
            <span class="rpg-status-tag">GAME DATA / 仮設定</span>
          </div>

          <div class="rpg-status-switch" role="group" aria-label="ステータス表示キャラクター">
            <button
              v-for="member in memberList"
              :key="member.key"
              class="rpg-status-tab"
              :class="{ active: activeKey === member.key }"
              type="button"
              :aria-pressed="activeKey === member.key"
              @click="selectMember(member.key)"
            >
              {{ member.name }}
            </button>
          </div>

          <div class="rpg-status-layout">
            <div class="rpg-status-identity">
              <div class="rpg-status-portrait">
                <img :src="activeMember.image" :alt="activeMember.name" />
                <span class="rpg-status-level">EMOTiON MEMBER</span>
              </div>
              <h3>{{ activeMember.name }}</h3>
              <p class="rpg-status-role">{{ activeMember.role }}</p>
              <p class="rpg-status-bio">{{ activeMember.description }}</p>
            </div>

            <div class="rpg-status-details">
              <div class="rpg-profile-facts">
                <div><span>AGE / 年齢</span><strong>{{ activeMember.age }}</strong></div>
                <div><span>HOBBY / 趣味</span><strong>{{ activeMember.hobby }}</strong></div>
                <div><span>PERSONALITY / 性格</span><strong>{{ activeMember.personality }}</strong></div>
              </div>

              <div class="rpg-stats" aria-label="ゲーム用ステータス">
                <div v-for="stat in statDefinitions" :key="stat.key" class="rpg-stat">
                  <div class="rpg-stat-label">
                    <span>{{ stat.name }} <small>{{ stat.label }}</small></span>
                    <strong>{{ activeMember.stats[stat.key] }}</strong>
                  </div>
                  <div
                    class="rpg-stat-track"
                    role="meter"
                    :aria-label="`${stat.name} ${stat.label}`"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    :aria-valuenow="activeMember.stats[stat.key]"
                  >
                    <span :style="{ width: `${activeMember.stats[stat.key]}%` }"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section class="character-talk" id="characterTalk" aria-labelledby="talk-title">
        <p class="section-label">02 / CHARACTER TALK</p>
        <h2 id="talk-title">LET'S TALK!</h2>
        <p>CoCoとKYOYAの日常会話を楽しもう。</p>

        <div class="talk-container">
          <div class="talk-character" :class="{ active: activeSpeaker === 'coco' }">
            <img :src="cocoImage" alt="CoCo" />
            <h3>CoCo</h3>
            <span>FREE SPIRIT</span>
          </div>

          <div class="talk-center">
            <div class="talk-status">{{ conversationStatus }}</div>
            <div class="talk-bubble" aria-live="polite" aria-atomic="true">
              <p id="talkSpeaker">{{ speaker }}</p>
              <p id="talkText">{{ line }}</p>
            </div>
            <div class="talk-controls">
              <button class="talk-button" type="button" :disabled="isTalking" @click="beginConversation">会話を開始する</button>
              <button class="talk-button" type="button" :disabled="!isTalking" @click="nextConversation">次の会話へ →</button>
            </div>
          </div>

          <div class="talk-character" :class="{ active: activeSpeaker === 'kyoya' }">
            <img :src="kyoyaImage" alt="KYOYA" />
            <h3>KYOYA</h3>
            <span>THE STRATEGIST</span>
          </div>
        </div>
      </section>

      <section class="section music">
        <SectionHeading
          label="03 / THEIR WORLD"
          title="MORE ABOUT MEMBERS"
          description="メンバーの個性や日常、活動の裏側も動画で発信しています。"
        />
        <CommonButton href="/vue.html?page=contents" label="EXPLORE CONTENTS →" appearance="hero" />
      </section>
    </main>

    <Footer copyright="© 2026 EMOTiON OFFICIAL" />
  </div>
</template>

<style scoped>
.members-page {
  overflow-x: clip;
}

.members-overview-grid {
  margin-top: 35px;
}

.members-overview-grid :deep(.home-member-image) {
  height: clamp(300px, 36vw, 440px);
}

.members-overview-grid :deep(.home-member-description) {
  max-width: 36em;
}

.member-tabs {
  margin-top: 38px;
}

.members-page .profile-panel {
  scroll-margin-top: 24px;
}

.members-page .character-talk {
  text-align: center;
}

.members-page .talk-container {
  text-align: initial;
}

.members-page .talk-bubble {
  min-width: 0;
}

.members-page .rpg-status-tag {
  white-space: normal;
  text-align: center;
}

@media (max-width: 700px) {
  .members-overview-grid :deep(.home-member-image) {
    height: clamp(300px, 90vw, 420px);
  }

  .members-page .rpg-profile-facts {
    grid-template-columns: 1fr;
  }
}
</style>
