
// ===================================
// Hamburger Menu
// ===================================

(() => {

    const menuToggle = document.getElementById("menuToggle");
    const globalNav = document.getElementById("globalNav");
    const drawerBackdrop = document.getElementById("drawerBackdrop");

    // 必要なHTML要素が存在しない場合はメニュー処理を終了
    if (!menuToggle || !globalNav || !drawerBackdrop) {
        console.warn("Hamburger Menu: 必要なHTML要素が見つかりません。");
        return;
    }

    // メニューを閉じる関数
    function closeDrawer() {
        globalNav.classList.remove("active");
        menuToggle.classList.remove("active");
        drawerBackdrop.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
    }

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

    // Escapeキーでも閉じる
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeDrawer();
        }
    });

})();


// ===================================
// Mouse Glow Effect
// ===================================

(() => {

    // PC以外では実行しない
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    // 光のエフェクトを生成
    const glow = document.createElement("div");
    glow.id = "cursor-glow";

    document.body.appendChild(glow);

    // マウスの座標
    let mouseX = 0;
    let mouseY = 0;

    // 光の現在位置
    let glowX = 0;
    let glowY = 0;

    // マウス移動を取得
    document.addEventListener("mousemove", event => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        glow.classList.add("active");

    });

    // 画面外に出たら消す
    document.addEventListener("mouseleave", () => {
        glow.classList.remove("active");
    });

    // 滑らかな追従処理
    function animateGlow() {

        const speed = 0.12;

        glowX += (mouseX - glowX) * speed;
        glowY += (mouseY - glowY) * speed;

        glow.style.left = `${glowX}px`;
        glow.style.top = `${glowY}px`;

        requestAnimationFrame(animateGlow);
    }

    animateGlow();

})();
