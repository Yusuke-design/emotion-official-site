// =================================
// CHARACTER TALK
// =================================

// HTML要素を取得
const startTalk = document.getElementById("startTalk");
const nextTalk = document.getElementById("nextTalk");

const talkSpeaker = document.getElementById("talkSpeaker");
const talkText = document.getElementById("talkText");
const talkStatus = document.getElementById("talkStatus");

const cocoCharacter = document.getElementById("cocoCharacter");
const kyoyaCharacter = document.getElementById("kyoyaCharacter");


// =================================
// 会話データ
// =================================

const conversations = [

  [
    {
      speaker: "CoCo",
      text: "ねえキョウヤ！今日も頑張っていこうよ！"
    },
    {
      speaker: "KYOYA",
      text: "その前に、今日の目標を決めよう。"
    },
    {
      speaker: "CoCo",
      text: "えー！とりま、楽しむことが一番でしょ！"
    },
    {
      speaker: "KYOYA",
      text: "楽しむためにも、計画は大切だと思うけどね。"
    },
    {
      speaker: "CoCo",
      text: "もう！キョウヤは真面目すぎるんだよ！"
    }
  ],

  [
    {
      speaker: "KYOYA",
      text: "CoCo、昨日お願いした資料は完成した？"
    },
    {
      speaker: "CoCo",
      text: "もちろん！……たぶん！"
    },
    {
      speaker: "KYOYA",
      text: "たぶん、というのが少し気になるんだけど。"
    },
    {
      speaker: "CoCo",
      text: "細かいことは気にしない！気楽に行こうよ！"
    },
    {
      speaker: "KYOYA",
      text: "少しは慎重に考えてほしいな……。"
    }
  ],

  [
    {
      speaker: "CoCo",
      text: "キョウヤって、どうしてそんなに筋トレするの？"
    },
    {
      speaker: "KYOYA",
      text: "毎日の積み重ねが、自分を成長させるからだよ。"
    },
    {
      speaker: "CoCo",
      text: "なるほど！じゃあ俺も今日から頑張る！"
    },
    {
      speaker: "KYOYA",
      text: "珍しいね。何を始めるつもり？"
    },
    {
      speaker: "CoCo",
      text: "毎日の酒の量を減らすこと！"
    },
    {
      speaker: "KYOYA",
      text: "酒は減らすより飲まないほうが健康にいいと思うけどね…"
    }
  ]

];


// =================================
// 状態管理
// =================================

// 現在の会話セット
let currentConversation = [];

// 現在のセリフ番号
let currentIndex = 0;

// 会話中かどうか
let isTalking = false;


// =================================
// 会話開始
// =================================

function beginConversation() {

  // ランダムに会話を選択
  const randomIndex = Math.floor(
    Math.random() * conversations.length
  );

  currentConversation = conversations[randomIndex];

  // セリフ番号を初期化
  currentIndex = 0;

  // 会話状態を変更
  isTalking = true;

  // ボタン状態を変更
  startTalk.disabled = true;
  nextTalk.disabled = false;

  // ステータス表示
  talkStatus.textContent = "CONVERSATION STARTED";

  // 最初のセリフを表示
  showConversation();

}


// =================================
// セリフ表示
// =================================

function showConversation() {

  const conversation = currentConversation[currentIndex];

  // 話者を表示
  talkSpeaker.textContent = conversation.speaker;

  // セリフを表示
  talkText.textContent = conversation.text;

  // 話しているキャラクターを強調
  cocoCharacter.classList.toggle(
    "active",
    conversation.speaker === "CoCo"
  );

  kyoyaCharacter.classList.toggle(
    "active",
    conversation.speaker === "KYOYA"
  );

}


// =================================
// 次のセリフへ
// =================================

function nextConversation() {

  if (!isTalking) return;

  // セリフ番号を1つ進める
  currentIndex++;

  // 最後まで到達したか確認
  if (currentIndex >= currentConversation.length) {

    endConversation();

    return;
  }

  // 次のセリフを表示
  showConversation();

}


// =================================
// 会話終了
// =================================

function endConversation() {

  isTalking = false;

  talkSpeaker.textContent = "SYSTEM";

  talkText.textContent =
    "会話は終了しました。またお話ししましょう！";

  talkStatus.textContent = "CONVERSATION COMPLETED";

  // キャラクターの強調を解除
  cocoCharacter.classList.remove("active");
  kyoyaCharacter.classList.remove("active");

  // ボタン状態を戻す
  startTalk.disabled = false;
  nextTalk.disabled = true;

}


// =================================
// イベント登録
// =================================

startTalk.addEventListener(
  "click",
  beginConversation
);

nextTalk.addEventListener(
  "click",
  nextConversation
);