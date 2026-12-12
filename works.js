
const worksGrid = document.getElementById("works-grid");
const pagination = document.getElementById("pagination");

let works = [];
let currentPage = 1;

const itemsPerPage = 3;

// 楽曲データを読み込む
fetch("music-data.json")
  .then(response => response.json())
  .then(data => {
    works = data;
    displayWorks();
  });

// 動画を表示する
function displayWorks() {
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const currentWorks = works.slice(start, end);

  worksGrid.innerHTML = currentWorks.map(work => `
    <a
      href="${work.url}"
      target="_blank"
      rel="noopener noreferrer"
      class="work-card"
    >
      <img
        src="https://img.youtube.com/vi/${work.videoId}/hqdefault.jpg"
        alt="${work.title}"
      >

      <div class="work-info">
        <span>MUSIC VIDEO</span>
        <h3>${work.title}</h3>
        <p>WATCH ON YOUTUBE ↗</p>
      </div>
    </a>
  `).join("");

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
