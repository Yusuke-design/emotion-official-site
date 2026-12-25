document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("song-form");
  const list = document.getElementById("song-list");
  const keywordList = document.getElementById("keyword-list");
  const keywordInput = document.getElementById("keyword-input");
  const videoIdInput = document.getElementById("video-id");
  const songUrlInput = document.getElementById("song-url");
  const videoIdStatus = document.getElementById("video-id-status");
  const titleInput = document.getElementById("title");
  const candidatesElement = document.getElementById("keyword-candidates");
  const generatorStatus = document.getElementById("generator-status");
  const addSelectedButton = document.getElementById("add-selected-keywords");
  const notice = document.getElementById("notice");
  const count = document.getElementById("song-count");
  const saveButton = document.getElementById("save-button");
  const cancelButton = document.getElementById("cancel-edit");
  let songs = [];
  let keywords = [];
  let keywordCandidates = [];
  let lastAutoFilledVideoId = "";

  const englishStopWords = new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "is", "it", "of", "on", "or", "s", "the", "to", "with", "original", "track"]);
  const themeDictionary = [
    { match: /party|パーティ|ぱーてぃ|祭|フェス/i, terms: ["party", "パーティー", "festival", "お祭り"] },
    { match: /halloween|ハロウィン|はろうぃん|おばけ/i, terms: ["halloween", "ハロウィン", "仮装", "spooky"] },
    { match: /dream|夢|ドリーム/i, terms: ["dream", "夢", "幻想"] },
    { match: /tokyo|東京|japan|日本/i, terms: ["tokyo", "東京", "japan", "日本"] },
    { match: /samurai|侍|武士/i, terms: ["samurai", "侍", "武士"] },
    { match: /rap|hip[ -]?hop|ラップ/i, terms: ["rap", "hip hop", "ラップ"] },
    { match: /love|愛|恋/i, terms: ["love", "愛", "恋"] },
    { match: /reborn|rise again|復活|再生/i, terms: ["reborn", "復活", "再生"] },
    { match: /generation|世代|ジェネレーション/i, terms: ["generation", "世代", "新世代"] },
    { match: /champion|チャンピオン|王者|flag|フラッグ|旗/i, terms: ["champion", "チャンピオン", "王者", "flag"] },
    { match: /easy|relax|気楽|イージー/i, terms: ["easy", "relax", "気楽"] },
    { match: /anthem|アンセム/i, terms: ["anthem", "アンセム"] },
  ];

  function normalizeKeyword(value) {
    return value.trim().normalize("NFKC").toLocaleLowerCase();
  }

  function generateKeywordCandidates() {
    const title = titleInput.value.trim();
    if (!title) {
      keywordCandidates = [];
      renderKeywordCandidates();
      generatorStatus.textContent = "先に楽曲タイトルを入力してください。";
      return;
    }

    const generated = [];
    const seen = new Set(keywords.map(normalizeKeyword));
    const addCandidate = (text, source) => {
      const value = text.trim();
      const normalized = normalizeKeyword(value);
      if (!value || !normalized || seen.has(normalized) || value.length > 100) return;
      seen.add(normalized);
      generated.push({ text: value, source });
    };

    const englishWords = title.match(/[A-Za-z]+/g) || [];
    for (const word of englishWords) {
      const normalized = word.toLocaleLowerCase();
      if (normalized.length > 1 && !englishStopWords.has(normalized)) addCandidate(normalized, "タイトル由来");
    }

    const japaneseChunks = title.match(/[一-龯々〆ヵヶぁ-ゖァ-ヺー]+/g) || [];
    for (const chunk of japaneseChunks) {
      addCandidate(chunk, "タイトル由来");
      const characters = Array.from(chunk);
      if (characters.length >= 7) {
        for (let index = 0; index < characters.length - 1; index += 1) {
          addCandidate(characters.slice(index, index + 2).join(""), "タイトル由来");
        }
      }
    }

    for (const entry of themeDictionary) {
      if (entry.match.test(title)) {
        for (const term of entry.terms) addCandidate(term, "テーマ辞書");
      }
    }

    keywordCandidates = generated.slice(0, 40);
    renderKeywordCandidates();
    generatorStatus.textContent = keywordCandidates.length
      ? keywordCandidates.length + "件の候補を作成しました。追加する候補を選択してください。"
      : "新しい候補はありません。タイトルを変えるか、手動で追加してください。";
  }

  function renderKeywordCandidates() {
    candidatesElement.replaceChildren();
    keywordCandidates.forEach((candidate, index) => {
      const row = document.createElement("label");
      row.className = "candidate-row";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = String(index);
      checkbox.setAttribute("aria-label", candidate.text + "を追加");
      const text = document.createElement("span");
      text.className = "candidate-text";
      text.textContent = candidate.text;
      const source = document.createElement("small");
      source.className = "candidate-source";
      source.textContent = candidate.source;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "candidate-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", candidate.text + "を候補から削除");
      remove.addEventListener("click", () => {
        keywordCandidates.splice(index, 1);
        renderKeywordCandidates();
      });
      row.append(checkbox, text, source, remove);
      candidatesElement.append(row);
    });
    addSelectedButton.hidden = keywordCandidates.length === 0;
  }

  function addSelectedCandidates() {
    const selectedIndexes = [...candidatesElement.querySelectorAll('input[type="checkbox"]:checked')]
      .map((checkbox) => Number(checkbox.value));
    if (!selectedIndexes.length) {
      generatorStatus.textContent = "追加する候補を選択してください。";
      return;
    }
    const selected = new Set(selectedIndexes);
    const existing = new Set(keywords.map(normalizeKeyword));
    const additions = [];
    keywordCandidates.forEach((candidate, index) => {
      if (!selected.has(index)) return;
      const normalized = normalizeKeyword(candidate.text);
      if (!existing.has(normalized)) {
        existing.add(normalized);
        additions.push(candidate.text);
      }
    });
    keywords.push(...additions);
    keywordCandidates = keywordCandidates.filter((_, index) => !selected.has(index));
    renderKeywords();
    renderKeywordCandidates();
    generatorStatus.textContent = additions.length + "件を登録済みキーワードに追加しました。保存するとD1に反映されます。";
  }

  function setVideoIdStatus(message, type = "") {
    videoIdStatus.textContent = message;
    videoIdStatus.classList.toggle("is-error", type === "error");
    videoIdStatus.classList.toggle("is-success", type === "success");
  }

  function extractYouTubeVideoId(value) {
    let url;
    try {
      url = new URL(value.trim());
    } catch {
      return null;
    }
    if (url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase();
    let videoId = null;
    if (host === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] || null;
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(host)) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else {
        const pathParts = url.pathname.split("/").filter(Boolean);
        if (["shorts", "embed"].includes(pathParts[0])) videoId = pathParts[1] || null;
      }
    }
    return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : null;
  }

  function syncVideoIdFromUrl() {
    const videoId = extractYouTubeVideoId(songUrlInput.value);
    if (videoId) {
      videoIdInput.value = videoId;
      lastAutoFilledVideoId = videoId;
      setVideoIdStatus("YouTube動画IDをURLから自動入力しました。", "success");
      return;
    }

    if (lastAutoFilledVideoId && videoIdInput.value === lastAutoFilledVideoId) {
      videoIdInput.value = "";
    }
    lastAutoFilledVideoId = "";
    setVideoIdStatus("YouTube URLから動画IDを取得できません。動画IDを手動入力してください。", "error");
  }

  function announce(message, isError = false) {
    notice.textContent = message;
    notice.classList.toggle("error", isError);
    notice.classList.add("visible");
  }

  async function api(path, options = {}) {
    const response = await fetch(path, {
      credentials: "same-origin",
      cache: "no-store",
      ...options,
      headers: { ...(options.body ? { "content-type": "application/json" } : {}), ...(options.headers || {}) },
    });
    let payload;
    try { payload = await response.json(); } catch { payload = {}; }
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) throw new Error("Cloudflare Accessの認証を確認してください。");
      throw new Error(payload.error || "APIエラー (" + response.status + ")");
    }
    return payload;
  }

  function renderKeywords() {
    keywordList.replaceChildren();
    keywords.forEach((keyword, index) => {
      const chip = document.createElement("span");
      chip.className = "keyword-chip";
      const input = document.createElement("input");
      input.value = keyword;
      input.maxLength = 100;
      input.setAttribute("aria-label", "キーワード " + (index + 1));
      input.addEventListener("input", () => { keywords[index] = input.value; });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "キーワードを削除");
      remove.addEventListener("click", () => {
        keywords.splice(index, 1);
        renderKeywords();
      });
      chip.append(input, remove);
      keywordList.append(chip);
    });
  }

  function addKeyword() {
    const value = keywordInput.value.trim();
    if (!value) return;
    if (keywords.some((item) => item.trim() === value)) {
      announce("同じキーワードは追加できません。", true);
      return;
    }
    keywords.push(value);
    keywordInput.value = "";
    renderKeywords();
    keywordInput.focus();
  }

  function resetForm() {
    form.reset();
    document.getElementById("song-id").value = "";
    lastAutoFilledVideoId = "";
    keywordCandidates = [];
    renderKeywordCandidates();
    generatorStatus.textContent = "楽曲タイトルから候補を作ります。外部通信は行いません。";
    setVideoIdStatus("URLから自動入力できます。手動入力も可能です。");
    keywords = [];
    renderKeywords();
    document.getElementById("form-heading").textContent = "NEW TRACK";
    saveButton.textContent = "SAVE TO D1";
    cancelButton.hidden = true;
  }

  function editSong(song) {
    document.getElementById("song-id").value = song.id;
    document.getElementById("title").value = song.title;
    videoIdInput.value = song.videoId;
    songUrlInput.value = song.url;
    const urlVideoId = extractYouTubeVideoId(song.url);
    lastAutoFilledVideoId = urlVideoId === song.videoId ? song.videoId : "";
    setVideoIdStatus(lastAutoFilledVideoId
      ? "YouTube動画IDをURLから自動入力しました。"
      : "動画IDは手動で編集できます。");
    keywords = [...song.keywords];
    keywordCandidates = [];
    renderKeywordCandidates();
    generatorStatus.textContent = "楽曲タイトルから候補を作ります。外部通信は行いません。";
    renderKeywords();
    document.getElementById("form-heading").textContent = "EDIT TRACK #" + song.id;
    saveButton.textContent = "UPDATE D1";
    cancelButton.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderSongs() {
    list.replaceChildren();
    count.textContent = String(songs.length).padStart(2, "0");
    if (!songs.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "楽曲がまだ登録されていません。";
      list.append(empty);
      return;
    }
    songs.forEach((song) => {
      const card = document.createElement("article");
      card.className = "song-card";
      const image = document.createElement("div");
      image.className = "song-thumb";
      image.textContent = "YT";
      image.setAttribute("aria-hidden", "true");
      const info = document.createElement("div");
      info.className = "song-info";
      const title = document.createElement("div");
      title.className = "song-title";
      title.textContent = song.title;
      const meta = document.createElement("div");
      meta.className = "song-meta";
      meta.textContent = "ID " + song.id + " · " + song.videoId;
      const terms = document.createElement("div");
      terms.className = "song-keywords";
      terms.textContent = song.keywords.length ? song.keywords.join(" / ") : "キーワードなし";
      info.append(title, meta, terms);
      const actions = document.createElement("div");
      actions.className = "card-actions";
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "button button-quiet";
      edit.textContent = "EDIT";
      edit.addEventListener("click", () => editSong(song));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button delete-button";
      remove.textContent = "DELETE";
      remove.addEventListener("click", () => deleteSong(song));
      actions.append(edit, remove);
      card.append(image, info, actions);
      list.append(card);
    });
  }

  async function loadSongs() {
    list.setAttribute("aria-busy", "true");
    try {
      songs = await api("/api/admin/songs");
      if (!Array.isArray(songs)) throw new Error("楽曲データの形式が正しくありません。");
      renderSongs();
    } catch (error) {
      list.replaceChildren();
      const message = document.createElement("p");
      message.className = "empty-state";
      message.textContent = error.message;
      list.append(message);
      announce(error.message, true);
    } finally {
      list.setAttribute("aria-busy", "false");
    }
  }

  async function deleteSong(song) {
    if (!window.confirm("「" + song.title + "」を削除しますか？この楽曲の検索キーワードも削除されます。")) return;
    try {
      await api("/api/admin/songs/" + encodeURIComponent(song.id), { method: "DELETE" });
      announce("楽曲と検索キーワードを削除しました。");
      if (document.getElementById("song-id").value === String(song.id)) resetForm();
      await loadSongs();
    } catch (error) {
      announce(error.message, true);
    }
  }

  document.getElementById("add-keyword").addEventListener("click", addKeyword);
  document.getElementById("generate-keywords").addEventListener("click", generateKeywordCandidates);
  addSelectedButton.addEventListener("click", addSelectedCandidates);
  songUrlInput.addEventListener("input", syncVideoIdFromUrl);
  videoIdInput.addEventListener("input", () => {
    lastAutoFilledVideoId = "";
    setVideoIdStatus("動画IDを手動入力しています。");
  });
  keywordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addKeyword();
    }
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const id = document.getElementById("song-id").value;
    const payload = {
      title: document.getElementById("title").value,
      videoId: document.getElementById("video-id").value,
      url: document.getElementById("song-url").value,
      keywords: keywords.map((keyword) => keyword.trim()).filter(Boolean),
    };
    saveButton.disabled = true;
    try {
      await api(id ? "/api/admin/songs/" + encodeURIComponent(id) : "/api/admin/songs", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      announce(id ? "楽曲情報を更新しました。" : "楽曲を追加しました。");
      resetForm();
      await loadSongs();
    } catch (error) {
      announce(error.message, true);
    } finally {
      saveButton.disabled = false;
    }
  });
  cancelButton.addEventListener("click", resetForm);
  document.getElementById("reload-button").addEventListener("click", loadSongs);
  loadSongs();
});
