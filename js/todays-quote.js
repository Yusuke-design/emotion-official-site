(() => {
  const characterElement = document.getElementById("dailyQuoteCharacter");
  const messageElement = document.getElementById("dailyQuoteMessage");
  const button = document.getElementById("dailyQuoteButton");

  if (!characterElement || !messageElement || !button) return;

  const messages = [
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
    { character: "KYOYA", text: "新しい一日には、新しい可能性が待っています。" }
  ];

  let previousIndex = -1;

  function showRandomMessage() {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * messages.length);
    } while (nextIndex === previousIndex);

    previousIndex = nextIndex;
    characterElement.textContent = messages[nextIndex].character;
    messageElement.textContent = messages[nextIndex].text;
  }

  showRandomMessage();
  button.addEventListener("click", showRandomMessage);
})();
