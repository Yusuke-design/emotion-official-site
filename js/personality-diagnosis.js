(() => {
  const questions = [
    { text: "予定のない休日、まず何をする？", choices: ["気になる場所へ飛び出す", "一日の計画を立てる", "好きな音楽に浸る", "友だちに連絡してみる"] },
    { text: "チームで新しい企画を始めるなら？", choices: ["面白そう！まずやってみよう", "目的と段取りを整理する", "世界観や表現を考え込む", "みんなの意見を聞いてつなぐ"] },
    { text: "落ち込んだ友だちに、あなたは？", choices: ["外へ連れ出して気分転換", "何があったか聞いて一緒に考える", "そっと好きな曲を送る", "そばにいて話を聞く"] },
    { text: "心が動く瞬間に近いのは？", choices: ["予想外の冒険に出会ったとき", "努力が結果につながったとき", "音や景色に包まれたとき", "誰かと気持ちが通じたとき"] },
    { text: "大事な決断をするときの軸は？", choices: ["ワクワクするかどうか", "納得できる根拠があるか", "自分の美意識に合うか", "周りの人も笑顔になれるか"] },
    { text: "あなたが褒められて嬉しいのは？", choices: ["一緒にいると楽しい！", "頼りになるね", "センスがいいね", "話すと安心する"] },
    { text: "未来の自分にひとこと伝えるなら？", choices: ["もっと自由に楽しんで！", "一歩ずつ進めば大丈夫", "心の声を忘れないで", "大切な人と笑っていてね"] }
  ];
  const types = [
    { id: "coco", name: "ひらめきアドベンチャー", subtitle: "FEARLESS SPARK", image: "images/coco.png", description: "好奇心と行動力で、毎日に新しい風を吹き込むあなた。周りまで明るくするムードメーカーです。", coco: "そのひらめき、最高じゃん！一緒に面白いこと始めようぜ！", kyoya: "あなたの行動力は、周囲の可能性まで広げてくれます。" },
    { id: "kyoya", name: "誠実なストラテジスト", subtitle: "STEADY SIGNAL", image: "images/kyoya.png", description: "落ち着いて物事を見つめ、着実に答えへ進むあなた。信頼を積み上げるチームの要です。", coco: "困ったときに頼れるって、ほんと心強いよな！", kyoya: "丁寧に進むあなたらしさを、これからも大切にしてください。" },
    { id: "dreamer", name: "感性のドリームメイカー", subtitle: "CREATIVE WAVE", image: "images/coco.png", description: "豊かな感性で、何気ない日常から物語を見つけるあなた。独自の視点で世界に彩りを添えます。", coco: "そのアイデア、聞かせて！きっと世界が広がるね！", kyoya: "あなたの感性は、まだない景色を描く力になります。" },
    { id: "heart", name: "共感のハートコネクター", subtitle: "EMPATHY LINK", image: "images/kyoya.png", description: "人の気持ちに自然と寄り添えるあなた。あたたかなつながりを育てる、かけがえのない存在です。", coco: "あなたがいると、みんな自然と笑顔になれるんだ！", kyoya: "人の声に耳を傾ける優しさは、確かな強さです。" }
  ];
  const recommendations = {
    coco: [
      { title: "TAKE IT EASY!", category: "UPTEMPO TRACK", image: "images/take-it-easy.png", href: "https://youtu.be/cZLpq8C_p0k", reason: "軽やかなビートに乗って、あなたの行動力をさらに加速。" },
      { title: "EMOTiON SHORTS", category: "SHORT VIDEOS", image: "images/coco.png", href: "https://www.youtube.com/@EMOTiON-l2i-q7l/shorts", reason: "CoCoたちのショート動画で、次のひらめきを見つけよう。" },
      { title: "CoCo PROFILE", category: "CHARACTER", image: "images/coco.png", href: "members.html", reason: "自由で明るいCoCoのプロフィールをチェック。" }
    ],
    kyoya: [
      { title: "DreamCityTokyo", category: "EMOTiON MUSIC", image: "images/dream-city-tokyo.png", href: "https://youtu.be/eaqEDLteQhg", reason: "都会の景色を描く楽曲を、落ち着いて味わってみて。" },
      { title: "EMOTiON NOTE", category: "COLUMN", image: "images/kyoya.png", href: "https://note.com/ready_phlox6732", reason: "制作の考えや背景に触れて、好奇心を深められます。" },
      { title: "KYOYA PROFILE", category: "CHARACTER", image: "images/kyoya.png", href: "members.html", reason: "誠実で探究心のあるKYOYAの魅力をチェック。" }
    ],
    dreamer: [
      { title: "NEW GENERATION", category: "MUSIC VIDEO", image: "images/new-generation.png", href: "https://youtu.be/NwIukADI6XM", reason: "音と映像が描くEMOTiONの世界に浸ってみて。" },
      { title: "VISUAL GALLERY", category: "ARTWORKS", image: "images/dream-city-tokyo.png", href: "contents.html", reason: "楽曲アートやキャラクターのビジュアルを楽しめます。" },
      { title: "ORIGINAL WALLPAPER", category: "DIGITAL ITEM", image: "images/welcome.png", href: "https://suzuri.jp/mafuyu91228496/digital_products/168397", reason: "お気に入りのビジュアルを、日常の画面にも。" }
    ],
    heart: [
      { title: "EMOTiON SHORTS", category: "SHORT VIDEOS", image: "images/kyoya.png", href: "https://www.youtube.com/@EMOTiON-l2i-q7l/shorts", reason: "短い動画から、心に残るひとことや表情を見つけよう。" },
      { title: "EMOTiON NOTE", category: "COLUMN", image: "images/coco.png", href: "https://note.com/ready_phlox6732", reason: "作り手の想いや言葉に触れたいあなたにおすすめ。" },
      { title: "TAKE IT EASY!", category: "EMOTiON MUSIC", image: "images/take-it-easy.png", href: "https://youtu.be/cZLpq8C_p0k", reason: "肩の力を抜いて、音楽と一緒にひと休み。" }
    ]
  };
  const card = document.getElementById("diagnosis-card");
  const result = document.getElementById("diagnosis-result");
  const fill = document.getElementById("diagnosis-progress-fill");
  const stepLabel = document.getElementById("diagnosis-step");
  const percentLabel = document.getElementById("diagnosis-percent");
  if (!card || !result) return;
  let current = 0;
  let scores = [0, 0, 0, 0];

  function updateProgress() {
    const percent = Math.round(current / questions.length * 100);
    fill.style.width = `${percent}%`;
    stepLabel.textContent = `QUESTION ${String(Math.min(current + 1, questions.length)).padStart(2, "0")} / 07`;
    percentLabel.textContent = `${percent}%`;
  }
  function showQuestion() {
    result.hidden = true;
    card.hidden = false;
    const question = questions[current];
    card.classList.remove("is-entering");
    card.innerHTML = `<p class="diagnosis-question-index">SIGNAL ${String(current + 1).padStart(2, "0")}</p><h3>${question.text}</h3><div class="diagnosis-choices">${question.choices.map((choice, i) => `<button class="diagnosis-choice" type="button" data-score="${i}"><span class="choice-index">0${i + 1}</span><span>${choice}</span><span class="choice-arrow" aria-hidden="true">↗</span></button>`).join("")}</div>`;
    card.classList.add("is-entering");
    card.querySelectorAll(".diagnosis-choice").forEach(button => button.addEventListener("click", () => {
      scores[Number(button.dataset.score)] += 1;
      current += 1;
      updateProgress();
      if (current < questions.length) showQuestion(); else showResult();
    }));
    updateProgress();
  }
  function showResult() {
    const max = Math.max(...scores);
    const winner = scores.indexOf(max);
    const type = types[winner];
    card.hidden = true;
    const cards = recommendations[type.id].map(item => `<a class="diagnosis-recommendation-card" href="${item.href}" target="${item.href.startsWith("http") ? "_blank" : "_self"}" ${item.href.startsWith("http") ? 'rel="noopener noreferrer"' : ""}><div class="diagnosis-recommendation-image"><img src="${item.image}" alt="" loading="lazy"><span>${item.category}</span></div><div class="diagnosis-recommendation-copy"><h4>${item.title}<span aria-hidden="true">↗</span></h4><p>${item.reason}</p></div></a>`).join("");
    result.innerHTML = `<p class="diagnosis-result-kicker">SCAN COMPLETE / ${type.subtitle}</p><div class="diagnosis-result-main"><div class="diagnosis-result-portrait ${type.id}"><img src="${type.image}" alt="${type.name}タイプのキャラクター"></div><div><p class="diagnosis-result-label">あなたの診断結果</p><h3>${type.name}</h3><p class="diagnosis-result-description">${type.description}</p></div></div><div class="diagnosis-comments"><article><p>CoCo <span>MESSAGE</span></p><blockquote>${type.coco}</blockquote></article><article><p>KYOYA <span>MESSAGE</span></p><blockquote>${type.kyoya}</blockquote></article></div><section class="diagnosis-recommendations" aria-labelledby="diagnosis-recommendations-title"><p class="diagnosis-recommendations-kicker">CONTENT PICKUP / ${type.subtitle}</p><h3 id="diagnosis-recommendations-title">あなたへのおすすめ</h3><p class="diagnosis-recommendations-intro">${type.name}タイプのあなたにおすすめしたい、EMOTiONのコンテンツ。</p><div class="diagnosis-recommendation-grid">${cards}</div></section><div class="diagnosis-actions"><button class="diagnosis-action primary" id="diagnosis-retry" type="button">もう一度診断する <span aria-hidden="true">↻</span></button><button class="diagnosis-action" id="diagnosis-share" type="button">結果をシェア <span aria-hidden="true">↗</span></button></div><p class="diagnosis-share-status" id="diagnosis-share-status" aria-live="polite"></p>`;
    result.hidden = false;
    document.getElementById("diagnosis-retry").addEventListener("click", () => { current = 0; scores = [0, 0, 0, 0]; showQuestion(); document.getElementById("diagnosis-app").scrollIntoView({ behavior: "smooth" }); });
    document.getElementById("diagnosis-share").addEventListener("click", async () => {
      const shareData = { title: "EMOTiON性格診断", text: `私の診断結果は「${type.name}」でした！あなたも診断してみてね。`, url: window.location.href };
      const status = document.getElementById("diagnosis-share-status");
      try {
        if (navigator.share) await navigator.share(shareData);
        else {
          const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
          window.open(shareUrl, "_blank", "noopener,noreferrer");
          status.textContent = "Xのシェア画面を開きました。";
        }
      } catch (error) { if (error.name !== "AbortError") status.textContent = "シェアを開けませんでした。もう一度お試しください。"; }
    });
  }
  showQuestion();
})();
