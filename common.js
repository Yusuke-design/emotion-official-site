const menuToggle = document.getElementById("menuToggle");
const globalNav = document.getElementById("globalNav");
const drawerBackdrop = document.getElementById("drawerBackdrop");

// メニューを開閉する関数
function toggleDrawer() {
  const isOpen = globalNav.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);
  drawerBackdrop.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く"
  );
}

// メニューボタンをクリック
menuToggle.addEventListener("click", toggleDrawer);

// 背景をクリックしたら閉じる
drawerBackdrop.addEventListener("click", closeDrawer);

// メニュー内のリンクをクリックしたら閉じる
globalNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeDrawer);
});

// メニューを閉じる関数
function closeDrawer() {
  globalNav.classList.remove("active");
  menuToggle.classList.remove("active");
  drawerBackdrop.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "メニューを開く");
}

// Escapeキーでも閉じる
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});