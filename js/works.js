
const worksGrid = document.getElementById("works-grid");
const pagination = document.getElementById("pagination");

let works = [];
let currentPage = 1;

const itemsPerPage = 3;

// 楽曲データをWorkers API経由でD1から読み込む
async function loadWorks() {
  worksGrid.setAttribute("aria-busy", "true");
  try {
    const response = await fetch("/api/music");
    if (!response.ok) throw new Error("Music API returned " + response.status);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Music API returned an invalid response");
    works = data;
    currentPage = 1;
    displayWorks();
  } catch (error) {
    console.error("作品データをD1から読み込めませんでした", error);
    worksGrid.replaceChildren();
    pagination.replaceChildren();
    const message = document.createElement("p");
    message.className = "no-results";
    message.setAttribute("role", "alert");
    message.textContent = "作品データを読み込めませんでした。時間をおいて再度お試しください。";
    worksGrid.append(message);
  } finally {
    worksGrid.setAttribute("aria-busy", "false");
  }
}

// 動画を表示する
function displayWorks() {
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const currentWorks = works.slice(start, end);

  worksGrid.replaceChildren();
  currentWorks.forEach((work) => {
    const link = document.createElement("a");
    link.href = work.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "work-card";

    const image = document.createElement("img");
    image.src = "https://img.youtube.com/vi/" + encodeURIComponent(work.videoId) + "/hqdefault.jpg";
    image.alt = work.title;
    image.loading = "lazy";
    link.append(image);

    const info = document.createElement("div");
    info.className = "work-info";
    const label = document.createElement("span");
    label.textContent = "MUSIC VIDEO";
    const title = document.createElement("h3");
    title.textContent = work.title;
    const watch = document.createElement("p");
    watch.textContent = "WATCH ON YOUTUBE ↗";
    info.append(label, title, watch);
    link.append(info);
    worksGrid.append(link);
  });

  displayPagination();
}

// ページ番号を表示する
function displayPagination() {
  const totalPages = Math.ceil(works.length / itemsPerPage);

  let html = "";

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button
        class="${i === currentPage ? "active" : ""}"
        onclick="changePage(${i})"
      >
        ${i}
      </button>
    `;
  }

  pagination.innerHTML = html;
}

// ページを切り替える
function changePage(page) {
  currentPage = page;
  displayWorks();
}

loadWorks();
