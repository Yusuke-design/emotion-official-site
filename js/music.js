document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("emotion-lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const searchInput = document.getElementById("music-search-input");
  const searchButton = document.getElementById("music-search-button");
  const discographyList = document.getElementById("discography-list");

  async function loadSongs(keyword = "") {
    discographyList.setAttribute("aria-busy", "true");
    try {
      const url = new URL("/api/music", window.location.href);
      if (keyword.trim()) url.searchParams.set("q", keyword.trim());
      const response = await fetch(url);
      if (!response.ok) throw new Error("Music API returned " + response.status);
      renderSongs(await response.json());
    } catch (error) {
      console.error("楽曲データを読み込めませんでした", error);
      try {
        const response = await fetch("music-data.json");
        if (!response.ok) throw new Error("Static music data could not be loaded");
        const songs = await response.json();
        const normalizedKeyword = keyword.trim().toLocaleLowerCase();
        renderSongs(normalizedKeyword
          ? songs.filter((song) => song.title.toLocaleLowerCase().includes(normalizedKeyword)
              || (song.keywords || []).some((term) => term.toLocaleLowerCase().includes(normalizedKeyword)))
          : songs);
      } catch (fallbackError) {
        console.error("代替の楽曲データも読み込めませんでした", fallbackError);
        discographyList.replaceChildren();
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent = "楽曲データを読み込めませんでした。時間をおいて再度お試しください。";
        discographyList.append(message);
      }
    } finally {
      discographyList.setAttribute("aria-busy", "false");
    }
  }

  function renderSongs(songs) {
    discographyList.replaceChildren();
    if (!songs.length) {
      const message = document.createElement("p");
      message.className = "no-results";
      message.textContent = "該当する楽曲がありません。";
      discographyList.append(message);
      return;
    }

    songs.forEach((song, index) => {
      const link = document.createElement("a");
      link.href = song.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "discography-item";

      const image = document.createElement("img");
      image.src = "https://img.youtube.com/vi/" + encodeURIComponent(song.videoId) + "/hqdefault.jpg";
      image.alt = song.title;
      image.loading = "lazy";
      link.append(image);

      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      link.append(number);

      const info = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = song.title;
      const description = document.createElement("p");
      description.textContent = "EMOTiON ORIGINAL TRACK";
      info.append(title, description);
      link.append(info);

      const watch = document.createElement("span");
      watch.textContent = "▶ WATCH ON YOUTUBE ↗";
      link.append(watch);
      discographyList.append(link);
    });
  }

  function openLightbox(image) {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt || "拡大画像";
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  searchButton.addEventListener("click", () => loadSongs(searchInput.value));
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loadSongs(searchInput.value);
  });
  discographyList.addEventListener("click", (event) => {
    const image = event.target.closest(".discography-item img");
    if (!image) return;
    event.preventDefault();
    openLightbox(image);
  });
  document.getElementById("emotion-lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("active")) closeLightbox();
  });

  loadSongs();
});
